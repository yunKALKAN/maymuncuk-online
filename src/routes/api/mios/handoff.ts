import { createFileRoute } from "@tanstack/react-router";
import { buildMiosHandoff, MIOS_HANDOFF_HEADER } from "@/lib/auth/mios-handoff.server";
import { resolveTenant } from "@/lib/auth/tenant.server";
import { getSessionUser } from "@/lib/auth/verify.server";

export const Route = createFileRoute("/api/mios/handoff")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const auth = request.headers.get("authorization");
        const bearer = auth?.startsWith("Bearer ") ? auth.slice(7) : undefined;
        const user = await getSessionUser(bearer);
        if (!user) {
          return Response.json({ ok: false, reason: "Maymuncuk session required" }, { status: 401 });
        }
        const membership = await resolveTenant(user.id, true).catch(() => null);
        if (!membership) {
          return Response.json({ ok: false, reason: "tenant membership required" }, { status: 403 });
        }
        const handoff = buildMiosHandoff(user.id, membership.tenantId);
        if (!handoff.configured) {
          return Response.json({ ok: false, reason: handoff.reason }, { status: 503 });
        }
        return new Response(
          JSON.stringify({
            ok: true,
            elevated: false,
            header: MIOS_HANDOFF_HEADER,
            signature: handoff.signature,
            body: handoff.body,
            target: handoff.target,
          }),
          {
            status: 200,
            headers: {
              "content-type": "application/json",
              [MIOS_HANDOFF_HEADER]: handoff.signature,
            },
          },
        );
      },
    },
  },
});
