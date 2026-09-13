import { create } from "zustand";

export type AuthMode = "login" | "register";

type UiState = {
  authMode: AuthMode | null;
  demoSectorId: string | null;
  manifestoOpen: boolean;
  mobileOpen: boolean;
  registerSectorId: string;
  finderSectorId: string;
  openAuth: (mode: AuthMode, sectorId?: string) => void;
  closeAuth: () => void;
  openDemo: (sectorId: string) => void;
  closeDemo: () => void;
  setManifesto: (open: boolean) => void;
  setMobileOpen: (open: boolean) => void;
  setRegisterSector: (id: string) => void;
  setFinderSector: (id: string) => void;
};

export const useUi = create<UiState>((set) => ({
  authMode: null,
  demoSectorId: null,
  manifestoOpen: false,
  mobileOpen: false,
  registerSectorId: "market",
  finderSectorId: "market",
  openAuth: (mode, sectorId) =>
    set((s) => ({
      authMode: mode,
      mobileOpen: false,
      registerSectorId: sectorId ?? s.registerSectorId,
    })),
  closeAuth: () => set({ authMode: null }),
  openDemo: (sectorId) => set({ demoSectorId: sectorId }),
  closeDemo: () => set({ demoSectorId: null }),
  setManifesto: (open) => set({ manifestoOpen: open }),
  setMobileOpen: (open) => set({ mobileOpen: open }),
  setRegisterSector: (id) => set({ registerSectorId: id }),
  setFinderSector: (id) => set({ finderSectorId: id }),
}));
