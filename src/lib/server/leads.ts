import { createServerFn } from "@tanstack/react-start";

export const submitLead = createServerFn({ method: "POST" })
  .validator((input: { name: string; contact: string; note: string }) => {
    const name = String(input?.name ?? "").trim();
    const contact = String(input?.contact ?? "").trim();
    const note = String(input?.note ?? "").trim();
    if (name.length < 2) throw new Error("Ad gerekli");
    if (contact.length < 3) throw new Error("İletişim bilgisi gerekli");
    if (note.length < 4) throw new Error("Not gerekli");
    return { name, contact, note };
  })
  .handler(async ({ data }) => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const id = crypto.randomUUID();
    await sql`
      insert into leads (id, name, contact, note)
      values (${id}, ${data.name}, ${data.contact}, ${data.note})
    `;
    return { id };
  });
