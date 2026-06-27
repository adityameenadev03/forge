import { create } from 'zustand';
import type { Workspace } from '@/types';

interface WorkspaceStore {
  workspaces: Workspace[];
  activeWorkspace: Workspace | null;
  setWorkspaces: (workspaces: Workspace[]) => void;
  addWorkspace: (workspace: Workspace) => void;
  setActiveWorkspace: (workspace: Workspace | null) => void;
  fetchWorkspaces: () => Promise<void>;
}

export const useWorkspaceStore = create<WorkspaceStore>((set, get) => ({
  workspaces: [],
  activeWorkspace: null,

  setWorkspaces: (workspaces) => {
    set({ workspaces });
    if (!get().activeWorkspace && workspaces.length > 0) {
      set({ activeWorkspace: workspaces[0] });
    }
  },

  addWorkspace: (workspace) => {
    set((state) => ({
      workspaces: [workspace, ...state.workspaces],
      activeWorkspace: workspace,
    }));
  },

  setActiveWorkspace: (workspace) => set({ activeWorkspace: workspace }),

  fetchWorkspaces: async () => {
    const supabase = (await import('@/lib/supabase/client')).createClient();
    const { data } = await supabase
      .from('workspaces')
      .select('*')
      .order('created_at', { ascending: false });

    set({ workspaces: data ?? [] });
  },
}));