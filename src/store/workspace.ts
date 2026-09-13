import { create } from "zustand";

export type Workspace = {
  businessName: string;
  sectorId: string;
  contact: string;
  createdAt: number;
};

const KEY = "maymuncuk.workspace";

function read(): Workspace | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Workspace;
    if (!parsed?.businessName || !parsed?.sectorId) return null;
    return parsed;
  } catch {
    return null;
  }
}

function write(ws: Workspace | null) {
  if (typeof window === "undefined") return;
  if (!ws) {
    localStorage.removeItem(KEY);
    return;
  }
  localStorage.setItem(KEY, JSON.stringify(ws));
}

type WorkspaceState = {
  workspace: Workspace | null;
  hydrated: boolean;
  hydrate: () => void;
  save: (ws: Omit<Workspace, "createdAt">) => Workspace;
  clear: () => void;
};

export const useWorkspace = create<WorkspaceState>((set) => ({
  workspace: null,
  hydrated: false,
  hydrate: () => set({ workspace: read(), hydrated: true }),
  save: (input) => {
    const ws: Workspace = { ...input, createdAt: Date.now() };
    write(ws);
    set({ workspace: ws, hydrated: true });
    return ws;
  },
  clear: () => {
    write(null);
    set({ workspace: null });
  },
}));
