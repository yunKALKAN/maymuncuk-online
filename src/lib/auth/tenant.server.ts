import { getRequest } from "@tanstack/react-start/server";
import { getSql } from "@/lib/db";

export const TENANT_HEADER = "x-mios-tenant-id";
export const MAX_TENANTS_PER_USER = 2;

export class TenantRequiredError extends Error {
  readonly status = 403;
  constructor(message = "Forbidden: tenant membership required") {
    super(message);
    this.name = "TenantRequiredError";
  }
}

export type TenantMembership = {
  tenantId: string;
  role: "owner" | "admin" | "operator";
};

function requestedTenantId(): string | null {
  const request = getRequest();
  const raw = request?.headers.get(TENANT_HEADER)?.trim();
  return raw && raw.length > 0 ? raw : null;
}

export async function listUserTenants(userId: string): Promise<TenantMembership[]> {
  const sql = await getSql();
  const rows = await sql<{ tenant_id: string; role: TenantMembership["role"] }>`
    select tenant_id, role
    from tenant_members
    where user_id = ${userId}
    order by created_at asc
  `;
  return rows.map((r) => ({ tenantId: r.tenant_id, role: r.role }));
}

/**
 * Hard gate: userId yetmez. Aktif tenant, üyelik tablosundan gelmek zorunda.
 * Header yoksa kullanıcının ilk üyeliği seçilir.
 * Üyelik yoksa null (onboarding). Yanlış tenant id = 403.
 */
export async function resolveTenant(
  userId: string,
  required = false,
): Promise<TenantMembership | null> {
  const memberships = await listUserTenants(userId);
  if (memberships.length === 0) {
    if (required) throw new TenantRequiredError();
    return null;
  }
  const wanted = requestedTenantId();
  if (!wanted) return memberships[0];
  const hit = memberships.find((m) => m.tenantId === wanted);
  if (!hit) throw new TenantRequiredError("Forbidden: no membership for tenant");
  return hit;
}

export async function assertCanCreateTenant(userId: string): Promise<void> {
  const memberships = await listUserTenants(userId);
  if (memberships.length >= MAX_TENANTS_PER_USER) {
    throw new TenantRequiredError("Plan sınırı: en fazla 2 işletme");
  }
}
