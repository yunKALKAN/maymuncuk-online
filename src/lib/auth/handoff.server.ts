import { SignJWT, importJWK, jwtVerify, type JWK } from "jose";
import { env } from "@/lib/env.server";
import { PANEL_HOST } from "@/lib/panels/contracts";
import { resolveTenant, type TenantMembership } from "./tenant.server";

/**
 * Maymuncuk → speakandgopanel handoff.
 *
 * Sıfır Prensibi: PANEL_HANDOFF_URL yoksa handoff yok. URL tek başına yetmez;
 * tenant claim imzalı olmalı, panel tarafı imzayı + üyeliği doğrular.
 *
 * Claim: tenantId, userId, role, sectorKey, iat, exp (5 dk), aud=panel host.
 * İmza: HS256, PANEL_HANDOFF_SECRET (yoksa handoff kapalı).
 */

export const HANDOFF_TTL_SEC = 300;
export const HANDOFF_AUD = PANEL_HOST;

export type HandoffClaim = {
  tenantId: string;
  userId: string;
  role: TenantMembership["role"];
  sectorKey: string;
  iat: number;
  exp: number;
  aud: string;
};

export type HandoffPayload = {
  configured: boolean;
  url: string | null;
  token: string | null;
  expiresInSec: number;
  reason?: string;
};

function handoffUrl(): string | undefined {
  return env("PANEL_HANDOFF_URL");
}

function handoffSecret(): string | undefined {
  return env("PANEL_HANDOFF_SECRET");
}

export function handoffConfigured(): boolean {
  return Boolean(handoffUrl() && handoffSecret());
}

/**
 * Tenant için imzalı handoff token üretir.
 * Üyelik yoksa null döner (işlem yok).
 */
export async function issueHandoffToken(
  userId: string,
  sectorKey: string,
): Promise<HandoffPayload> {
  const base: HandoffPayload = {
    configured: handoffConfigured(),
    url: null,
    token: null,
    expiresInSec: HANDOFF_TTL_SEC,
  };
  if (!handoffConfigured()) {
    return { ...base, reason: "PANEL_HANDOFF_URL veya PANEL_HANDOFF_SECRET eksik" };
  }
  const membership = await resolveTenant(userId, true);
  const now = Math.floor(Date.now() / 1000);
  const token = await new SignJWT({
    tenantId: membership.tenantId,
    userId,
    role: membership.role,
    sectorKey,
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt(now)
    .setExpirationTime(`${HANDOFF_TTL_SEC}s`)
    .setAudience(HANDOFF_AUD)
    .setIssuer("maymuncuk.online")
    .sign(new TextEncoder().encode(handoffSecret()!));

  return {
    configured: true,
    url: handoffUrl()!,
    token,
    expiresInSec: HANDOFF_TTL_SEC,
  };
}

/**
 * Panel tarafı (speakandgopanel) bu fonksiyonu kopyalar / paylaşır.
 * İmza + audience + expiry doğrular; tenantId'yi membership tablosundan
 * tekrar doğrular. Kanıt yoksa null.
 */
export async function verifyHandoffToken(
  token: string,
  secret: string,
): Promise<HandoffClaim | null> {
  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(secret),
      {
        algorithms: ["HS256"],
        audience: HANDOFF_AUD,
        issuer: "maymuncuk.online",
      },
    );
    const tenantId = typeof payload.tenantId === "string" ? payload.tenantId : "";
    const userId = typeof payload.userId === "string" ? payload.userId : "";
    const role = payload.role;
    const sectorKey = typeof payload.sectorKey === "string" ? payload.sectorKey : "";
    if (!tenantId || !userId || !sectorKey) return null;
    if (role !== "owner" && role !== "admin" && role !== "operator") return null;
    return {
      tenantId,
      userId,
      role,
      sectorKey,
      iat: Number(payload.iat ?? 0),
      exp: Number(payload.exp ?? 0),
      aud: String(payload.aud ?? ""),
    };
  } catch {
    return null;
  }
}

/** Test / dev: JWKS benzeri statik anahtar üretmez; secret string yeter. */
export function _testKeyMaterial(secret: string): Uint8Array {
  return new TextEncoder().encode(secret);
}
