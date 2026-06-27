import { create } from 'zustand';

interface Workspace {
  id: string;
  name: string;
  slug: string;
  owner_id: string;
  created_at: string;
}

interface WorkspaceStore {
  workspaces: Workspace[];
  setWorkspaces: (workspaces: Workspace[]) => void;
  addWorkspace: (workspace: Workspace) => void;
  fetchWorkspaces: () => Promise<void>;
}

export const useWorkspaceStore = create<WorkspaceStore>((set) => ({
  workspaces: [],
  setWorkspaces: (workspaces) => set({ workspaces }),
  addWorkspace: (workspace) => 
    set((state) => ({ workspaces: [workspace, ...state.workspaces] })),
  fetchWorkspaces: async () => {
    const supabase = (await import('@/lib/supabase/client')).createClient();
    const { data } = await supabase
      .from('workspaces')
      .select('*')
      .order('created_at', { ascending: false });
    
    set({ workspaces: data || [] });
  },
}));