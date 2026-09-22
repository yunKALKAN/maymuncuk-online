import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import {
  handoffConfigured,
  issueHandoffToken,
  type HandoffPayload,
} from "@/lib/auth/handoff.server";
import { isSectorKey } from "@/lib/panels/contracts";

/**
 * Landing CTA → panel handoff.
 * Auth + tenant üyeliği şart. PANEL_HANDOFF_URL/SECRET yoksa configured=false,
 * token=null döner (Sıfır Prensibi: kanıt yoksa işlem yok).
 */
export const startPanelHandoff = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { sectorKey?: string }) => {
    const sectorKey = String(input?.sectorKey ?? "market").trim();
    if (!isSectorKey(sectorKey)) throw new Error("Geçersiz sektör");
    return { sectorKey };
  })
  .handler(async ({ context, data }): Promise<HandoffPayload> => {
    if (!context.tenantId) {
      return {
        configured: false,
        url: null,
        token: null,
        expiresInSec: 0,
        reason: "Tenant üyeliği yok — önce işletme oluştur",
      };
    }
    return issueHandoffToken(context.userId, data.sectorKey);
  });

export const getHandoffStatus = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ configured: boolean }> => ({
    configured: handoffConfigured(),
  }),
);
