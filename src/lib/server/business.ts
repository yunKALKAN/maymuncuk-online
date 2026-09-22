import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import { env } from "@/lib/env.server";
import { getPanelContract, isSectorKey } from "@/lib/panels/contracts";
import {
  assertCanCreateTenant,
  TenantRequiredError,
} from "@/lib/auth/tenant.server";

export type BusinessRecord = {
  id: string;
  tenantId: string;
  name: string;
  sectorId: string;
  contact: string | null;
  panelKey: string;
  modules: string[];
  trialEndsAt: string;
  provisionedAt: string | null;
  createdAt: string;
  panelHandoffConfigured: boolean;
};

function handoffConfigured(): boolean {
  return Boolean(env("PANEL_HANDOFF_URL"));
}

function mapRow(row: {
  id: string;
  tenant_id: string;
  name: string;
  sector_id: string;
  contact: string | null;
  panel_key: string;
  modules: unknown;
  trial_ends_at: string;
  provisioned_at: string | null;
  created_at: string;
}): BusinessRecord {
  const modules = Array.isArray(row.modules)
    ? row.modules.map((m) => String(m))
    : [];
  return {
    id: row.id,
    tenantId: row.tenant_id,
    name: row.name,
    sectorId: row.sector_id,
    contact: row.contact,
    panelKey: row.panel_key,
    modules,
    trialEndsAt: row.trial_ends_at,
    provisionedAt: row.provisioned_at,
    createdAt: row.created_at,
    panelHandoffConfigured: handoffConfigured(),
  };
}

const BUSINESS_COLS = `
      id, tenant_id, name, sector_id, contact, panel_key, modules,
      trial_ends_at, provisioned_at, created_at
`;

export const getMyBusiness = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    if (!context.tenantId) return null;
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{
      id: string;
      tenant_id: string;
      name: string;
      sector_id: string;
      contact: string | null;
      panel_key: string;
      modules: unknown;
      trial_ends_at: string;
      provisioned_at: string | null;
      created_at: string;
    }>`
      select ${sql.query ? BUSINESS_COLS : null}
      select id, tenant_id, name, sector_id, contact, panel_key, modules,
             trial_ends_at, provisioned_at, created_at
      from businesses
      where tenant_id = ${context.tenantId}
        and exists (
          select 1 from tenant_members m
          where m.tenant_id = businesses.tenant_id
            and m.user_id = ${context.userId}
        )
      limit 1
    `;
    return rows[0] ? mapRow(rows[0]) : null;
  });

export const createMyBusiness = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { name: string; sectorId: string; contact?: string }) => {
    const name = String(input?.name ?? "").trim();
    const sectorId = String(input?.sectorId ?? "").trim();
    const contact = String(input?.contact ?? "").trim();
    if (name.length < 2) throw new Error("İşletme adı gerekli");
    if (!isSectorKey(sectorId)) throw new Error("Geçersiz sektör");
    return { name, sectorId, contact: contact || null };
  })
  .handler(async ({ context, data }) => {
    await assertCanCreateTenant(context.userId);
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const contract = getPanelContract(data.sectorId);
    const tenantId = crypto.randomUUID();
    const businessId = crypto.randomUUID();
    const trialEndsAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    const modules = contract.modules.map((m) => m.id);
    const now = new Date().toISOString();

    await sql`
      insert into tenants (id, name, sector_id, created_at)
      values (${tenantId}, ${data.name}, ${data.sectorId}, ${now})
    `;
    await sql`
      insert into tenant_members (tenant_id, user_id, role, created_at)
      values (${tenantId}, ${context.userId}, ${"owner"}, ${now})
    `;
    await sql`
      insert into businesses (
        id, tenant_id, user_id, name, sector_id, contact, panel_key, modules,
        trial_ends_at, provisioned_at, created_at
      ) values (
        ${businessId},
        ${tenantId},
        ${context.userId},
        ${data.name},
        ${data.sectorId},
        ${data.contact},
        ${contract.key},
        ${JSON.stringify(modules)}::jsonb,
        ${trialEndsAt},
        ${now},
        ${now}
      )
    `;

    const rows = await sql<{
      id: string;
      tenant_id: string;
      name: string;
      sector_id: string;
      contact: string | null;
      panel_key: string;
      modules: unknown;
      trial_ends_at: string;
      provisioned_at: string | null;
      created_at: string;
    }>`
      select id, tenant_id, name, sector_id, contact, panel_key, modules,
             trial_ends_at, provisioned_at, created_at
      from businesses
      where id = ${businessId} and tenant_id = ${tenantId}
      limit 1
    `;
    if (!rows[0]) throw new TenantRequiredError("İşletme kaydı okunamadı");
    return mapRow(rows[0]);
  });

export const getIntegrationStatus = createServerFn({ method: "GET" }).handler(
  async () => {
    return {
      panelHandoffConfigured: handoffConfigured(),
      panelHost: "speakandgopanel.info",
      isolation: "tenant_members",
    };
  },
);
