import { createMiddleware } from "@tanstack/react-start";

/**
 * Auth + tenant middleware.
 * Sıra: same-site kapısı → userId → tenant membership.
 * Tenant yoksa context.tenantId null kalır (onboarding).
 * Per-tenant veri için handler tenantId yoksa işlem açmaz.
 */
export const authMiddleware = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    const { getBearerToken } = await import("./client");
    return next({ sendContext: { bearerToken: getBearerToken() ?? undefined } });
  })
  .server(async ({ next, context }) => {
    const { assertSameSiteRequest } = await import("./isolation.server");
    const { requireUserId } = await import("./verify.server");
    const { resolveTenant } = await import("./tenant.server");
    assertSameSiteRequest();
    const userId = await requireUserId(context.bearerToken);
    const tenant = await resolveTenant(userId, false);
    return next({
      context: {
        userId,
        tenantId: tenant?.tenantId ?? null,
        tenantRole: tenant?.role ?? null,
      },
    });
  });
