import { createHmac, randomBytes } from "node:crypto";
import { env } from "@/lib/env.server";

export const MIOS_HANDOFF_HEADER = "x-maymuncuk-signature";
export const MIOS_HANDOFF_TTL_MS = 15 * 60 * 1000;
export const PLANS = ["gate", "monthly", "annual", "cap"] as const;
export type PlanId = (typeof PLANS)[number];

export const OFFERS = [
  { id: "monthly", label: "Aylık", price: "399 TRY", period: "month", capUsd: 50 },
  { id: "annual", label: "Yıllık", price: "319 TRY", period: "month, billed yearly", capUsd: 50 },
  { id: "cap", label: "Tavan", price: "50 USD", period: "month ceiling", capUsd: 50 },
] as const;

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

export function buildMiosHandoff(actorId: string, tenantId: string, plan: PlanId = "gate", now = Date.now()) {
  const secret = env("MAYMUNCUK_HANDOFF_SECRET");
  if (!secret) return { configured: false as const, reason: "MAYMUNCUK_HANDOFF_SECRET missing" };
  if (!PLANS.includes(plan)) return { configured: false as const, reason: "unknown plan" };
  const body: MiosHandoffBody = {
    actorId,
    tenantId,
    plan,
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
    offers: OFFERS,
    paid: false,
  };
}
