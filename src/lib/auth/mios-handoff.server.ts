import { createHmac, randomBytes } from "node:crypto";
import { env } from "@/lib/env.server";

export const MIOS_HANDOFF_HEADER = "x-maymuncuk-signature";
export const MIOS_HANDOFF_TTL_MS = 15 * 60 * 1000;
export const PLANS = ["gate"] as const;
export type PlanId = (typeof PLANS)[number];

export type MiosHandoffBody = {
  actorId: string;
  tenantId: string;
  plan: PlanId;
  issuedAt: number;
  exp: number;
  nonce: string;
};

export function canonicalMiosHandoff(body: MiosHandoffBody) {
  return [body.actorId, body.tenantId, body.plan, body.issuedAt, body.exp, body.nonce].join("|");
}

export function signMiosHandoff(body: MiosHandoffBody, secret: string) {
  return createHmac("sha256", secret).update(canonicalMiosHandoff(body)).digest("hex");
}

export function buildMiosHandoff(actorId: string, tenantId: string, now = Date.now()) {
  const secret = env("MAYMUNCUK_HANDOFF_SECRET");
  if (!secret) return { configured: false as const, reason: "MAYMUNCUK_HANDOFF_SECRET missing" };
  const body: MiosHandoffBody = {
    actorId,
    tenantId,
    plan: "gate" as const,
    issuedAt: now,
    exp: now + MIOS_HANDOFF_TTL_MS,
    nonce: randomBytes(16).toString("hex"),
  };
  return {
    configured: true as const,
    header: MIOS_HANDOFF_HEADER,
    signature: signMiosHandoff(body, secret),
    body,
    target: env("MIOS_HANDOFF_URL") ?? null,
    paid: false,
  };
}
