import { createFileRoute } from "@tanstack/react-router";
import { buildMiosHandoff, MIOS_HANDOFF_HEADER, OFFERS, PLANS, type PlanId } from "@/lib/auth/mios-handoff.server";
import { resolveTenant } from "@/lib/auth/tenant.server";
import { getSessionUser } from "@/lib/auth/verify.server";

const intents: { actorId: string; tenantId: string; plan: PlanId; at: string }[] = [];

export const Route = createFileRoute("/api/mios/handoff")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const auth = request.headers.get("authorization");
        const bearer = auth?.startsWith("Bearer ") ? auth.slice(7) : undefined;
        const user = await getSessionUser(bearer);
        if (!user) return Response.json({ ok: false, reason: "Maymuncuk session required" }, { status: 401 });
        const membership = await resolveTenant(user.id, true).catch(() => null);
        if (!membership) return Response.json({ ok: false, reason: "tenant membership required" }, { status: 403 });
        const input = await request.json().catch(() => ({})) as { intent?: string; plan?: string };
        if (input.intent === "upsell") {
          const plan = PLANS.includes(input.plan as PlanId) ? (input.plan as PlanId) : "annual";
          if (plan === "gate") return Response.json({ ok: false, reason: "gate is not an upgrade" }, { status: 400 });
          intents.unshift({ actorId: user.id, tenantId: membership.tenantId, plan, at: new Date().toISOString() });
          return Response.json({
            ok: true,
            paid: false,
            entitlement: "gate",
            requested: plan,
            offers: OFFERS,
            checkout: null,
            reason: "Intent recorded. No payment adapter, so the plan stays gate.",
          });
        }
        const handoff = buildMiosHandoff(user.id, membership.tenantId, "gate");
        if (!handoff.configured) return Response.json({ ok: false, reason: handoff.reason }, { status: 503 });
        return new Response(JSON.stringify({
          ok: true,
          elevated: false,
          paid: false,
          header: MIOS_HANDOFF_HEADER,
          signature: handoff.signature,
          body: handoff.body,
          target: handoff.target,
          offers: OFFERS,
        }), {
          status: 200,
          headers: { "content-type": "application/json", [MIOS_HANDOFF_HEADER]: handoff.signature },
        });
      },
    },
  },
});
