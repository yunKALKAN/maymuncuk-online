import { createFileRoute } from "@tanstack/react-router";
import { canonicalMiosHandoff, signMiosHandoff, type MiosHandoffBody } from "@/lib/auth/mios-handoff.server";
import { getSql } from "@/lib/db";
import { env } from "@/lib/env.server";

function same(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export const Route = createFileRoute("/api/mios/youturk-consume")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = env("MAYMUNCUK_HANDOFF_SECRET");
        if (!secret) return Response.json({ ok: false, reason: "MAYMUNCUK_HANDOFF_SECRET missing" }, { status: 503 });
        const parsed = await request.json().catch(() => null) as { signature?: string; body?: MiosHandoffBody } | null;
        const body = parsed?.body;
        if (!body?.actorId || !body.tenantId || !body.nonce || !parsed?.signature) {
          return Response.json({ ok: false, reason: "claim incomplete" }, { status: 400 });
        }
        if (body.exp < Date.now()) return Response.json({ ok: false, reason: "claim expired" }, { status: 401 });
        const expected = signMiosHandoff(body, secret);
        if (!same(expected, parsed.signature) || canonicalMiosHandoff(body) !== [body.actorId, body.tenantId, body.issuedAt, body.exp, body.nonce].join("|")) {
          return Response.json({ ok: false, reason: "signature rejected" }, { status: 401 });
        }
        const sql = await getSql();
        const rows = await sql<{ id: string }>`
          update handoff_events
          set status = 'consumed', consumed_at = now()
          where token_jti = ${body.nonce} and status = 'issued' and expires_at > now()
          returning id
        `;
        if (rows.length === 0) return Response.json({ ok: false, reason: "claim not issuable" }, { status: 409 });
        return Response.json({ ok: true, tenantId: body.tenantId, actorId: body.actorId });
      },
    },
  },
});
