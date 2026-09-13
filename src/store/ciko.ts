import { create } from "zustand";
import type { CikoContext, CikoMode, CikoModuleId } from "@/lib/ciko/contract";

export type CikoStatus = "hazir" | "dinliyorum" | "anliyor" | "konusuyor";

export type CikoMessage = {
  id: number;
  role: "user" | "ciko";
  text: string;
};

type CikoState = {
  open: boolean;
  mode: CikoMode;
  status: CikoStatus;
  moduleId: CikoModuleId;
  sectorId: string;
  businessName: string;
  ciro: number;
  salesCount: number;
  lowStock: { name: string; stock: number }[];
  messages: CikoMessage[];
  setOpen: (open: boolean) => void;
  setStatus: (status: CikoStatus) => void;
  configure: (ctx: Partial<CikoContext> & { mode: CikoMode }) => void;
  setModule: (id: CikoModuleId) => void;
  setLive: (live: {
    ciro?: number;
    salesCount?: number;
    lowStock?: { name: string; stock: number }[];
  }) => void;
  push: (role: CikoMessage["role"], text: string) => void;
};

export const useCiko = create<CikoState>((set) => ({
  open: false,
  mode: "gateway",
  status: "hazir",
  moduleId: "sales",
  sectorId: "market",
  businessName: "",
  ciro: 0,
  salesCount: 0,
  lowStock: [],
  messages: [],
  setOpen: (open) => set({ open }),
  setStatus: (status) => set({ status }),
  configure: (ctx) =>
    set((s) => {
      const sectorId = ctx.sectorId ?? s.sectorId;
      const businessName = ctx.businessName ?? s.businessName;
      if (
        s.mode === ctx.mode &&
        s.sectorId === sectorId &&
        s.businessName === businessName
      ) {
        return s;
      }
      return { mode: ctx.mode, sectorId, businessName };
    }),
  setModule: (moduleId) => set({ moduleId }),
  setLive: (live) =>
    set((s) => {
      const ciro = live.ciro ?? s.ciro;
      const salesCount = live.salesCount ?? s.salesCount;
      const lowStock = live.lowStock ?? s.lowStock;
      const sameLow =
        lowStock.length === s.lowStock.length &&
        lowStock.every((p, i) => p.name === s.lowStock[i]?.name && p.stock === s.lowStock[i]?.stock);
      if (ciro === s.ciro && salesCount === s.salesCount && sameLow) return s;
      return { ciro, salesCount, lowStock };
    }),
  push: (role, text) =>
    set((s) => ({
      messages: [...s.messages.slice(-16), { id: Date.now(), role, text }],
    })),
}));
