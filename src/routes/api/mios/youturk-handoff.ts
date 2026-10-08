import { createFileRoute } from "@tanstack/react-router";
import { buildMiosHandoff } from "@/lib/auth/mios-handoff.server";
import { resolveTenant } from "@/lib/auth/tenant.server";
import { getSessionUser } from "@/lib/auth/verify.server";
import { getSql } from "@/lib/db";
import { env } from "@/lib/env.server";

function returnUrl(): string | null {
  const raw = env("YOUTURK_HANDOFF_URL");
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.hostname !== "localhost" && url.hostname !== "127.0.0.1") return null;
    return url.origin + url.pathname;
  } catch {
    return null;
  }
}

export const Route = createFileRoute("/api/mios/youturk-handoff")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const user = await getSessionUser();
        if (!user) {
          const login = new URL("/login", request.url);
          login.searchParams.set("next", "/api/mios/youturk-handoff");
          return Response.redirect(login, 302);
        }
        const target = returnUrl();
        if (!target) {
          return Response.json({ ok: false, reason: "YOUTURK_HANDOFF_URL missing" }, { status: 503 });
        }
        const membership = await resolveTenant(user.id, true).catch(() => null);
        if (!membership) {
          return Response.json({ ok: false, reason: "tenant membership required" }, { status: 403 });
        }
        const handoff = buildMiosHandoff(user.id, membership.tenantId);
        if (!handoff.configured) {
          return Response.json({ ok: false, reason: handoff.reason }, { status: 503 });
        }
        const sql = await getSql();
        await sql`
          insert into handoff_events (id, tenant_id, user_id, sector_key, token_jti, expires_at, status)
          values (
            ${handoff.body.nonce},
            ${handoff.body.tenantId},
            ${handoff.body.actorId},
            ${"media"},
            ${handoff.body.nonce},
            ${new Date(handoff.body.exp).toISOString()},
            ${"issued"}
          )
        `;
        const dest = new URL(target);
        dest.hash = `handoff=${encodeURIComponent(JSON.stringify({ signature: handoff.signature, body: handoff.body }))}`;
        return Response.redirect(dest, 302);
      },
    },
  },
});
