'use client';

import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { LogOut, Plus, Building2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import CreateWorkspace from '@/features/workspace/CreateWorkspace';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import type { User } from '@supabase/supabase-js';
import type { Workspace } from '@/types';

interface DashboardSidebarProps {
  user: User;
}

export default function DashboardSidebar({ user }: DashboardSidebarProps) {
  const { workspaces, activeWorkspace, setActiveWorkspace, fetchWorkspaces } = useWorkspaceStore();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    fetchWorkspaces();
  }, [fetchWorkspaces]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  return (
    <div className="w-64 border-r border-border flex flex-col bg-card">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center gap-2">
        <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
          <Building2 className="h-4 w-4 text-primary-foreground" />
        </div>
        <h1 className="font-semibold tracking-tight text-lg">Forge</h1>
      </div>

      {/* Workspaces */}
      <div className="flex-1 overflow-auto p-3">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-xs uppercase tracking-widest font-semibold text-muted-foreground">Workspaces</h2>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-7 w-7" 
            onClick={() => setShowCreateForm(!showCreateForm)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {showCreateForm && (
          <div className="mb-4 p-3 border border-border rounded-xl bg-background">
            <CreateWorkspace />
          </div>
        )}

        <div className="space-y-0.5">
          {workspaces.length === 0 ? (
            <div className="px-3 py-8 text-center text-sm text-muted-foreground">
              No workspaces yet
            </div>
          ) : (
            workspaces.map((ws: Workspace) => (
              <div
                key={ws.id}
                onClick={() => setActiveWorkspace(ws)}
                className={`px-3 py-2.5 rounded-xl cursor-pointer text-sm font-medium transition-all flex items-center gap-3
                  ${activeWorkspace?.id === ws.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-accent'
                  }`}
              >
                <div className="w-6 h-6 bg-white/20 rounded-md flex items-center justify-center text-xs shrink-0">
                  {ws.name[0].toUpperCase()}
                </div>
                <span className="truncate">{ws.name}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* User Info - Compact Footer */}
      <div className="p-3 border-t border-border mt-auto">
        <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-accent transition-colors">
          <div className="w-7 h-7 bg-primary/10 rounded-full flex items-center justify-center text-sm">
            {user?.email?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user?.email}</p>
            {activeWorkspace && (
              <p className="text-xs text-muted-foreground truncate">{activeWorkspace.name}</p>
            )}
          </div>
          <Button variant="ghost" size="icon" onClick={handleSignOut} className="h-8 w-8">
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}