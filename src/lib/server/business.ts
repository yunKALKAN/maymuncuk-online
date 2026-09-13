import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import { env } from "@/lib/env.server";
import { getPanelContract, isSectorKey } from "@/lib/panels/contracts";

export type BusinessRecord = {
  id: string;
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

export const getMyBusiness = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{
      id: string;
      name: string;
      sector_id: string;
      contact: string | null;
      panel_key: string;
      modules: unknown;
      trial_ends_at: string;
      provisioned_at: string | null;
      created_at: string;
    }>`
      select id, name, sector_id, contact, panel_key, modules,
             trial_ends_at, provisioned_at, created_at
      from businesses
      where user_id = ${context.userId}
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
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const existing = await sql<{ id: string }>`
      select id from businesses where user_id = ${context.userId} limit 1
    `;
    if (existing[0]) {
      throw new Error("Bu hesapta zaten bir işletme var");
    }
    const contract = getPanelContract(data.sectorId);
    const id = crypto.randomUUID();
    const trialEndsAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    const modules = contract.modules.map((m) => m.id);
    const now = new Date().toISOString();
    await sql`
      insert into businesses (
        id, user_id, name, sector_id, contact, panel_key, modules,
        trial_ends_at, provisioned_at, created_at
      ) values (
        ${id},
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
      name: string;
      sector_id: string;
      contact: string | null;
      panel_key: string;
      modules: unknown;
      trial_ends_at: string;
      provisioned_at: string | null;
      created_at: string;
    }>`
      select id, name, sector_id, contact, panel_key, modules,
             trial_ends_at, provisioned_at, created_at
      from businesses
      where id = ${id} and user_id = ${context.userId}
      limit 1
    `;
    if (!rows[0]) throw new Error("İşletme kaydı okunamadı");
    return mapRow(rows[0]);
  });

export const getIntegrationStatus = createServerFn({ method: "GET" }).handler(
  async () => {
    return {
      panelHandoffConfigured: handoffConfigured(),
      panelHost: "speakandgopanel.info",
    };
  },
);
