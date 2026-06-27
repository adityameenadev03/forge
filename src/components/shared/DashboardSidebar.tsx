'use client';

import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { LogOut, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import CreateWorkspace from '@/features/workspace/CreateWorkspace';
import { useWorkspaceStore } from '@/stores/workspaceStore';

interface DashboardSidebarProps {
  user: any;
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
    <div className="w-72 border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-2xl font-bold tracking-tight">Forge</h1>
      </div>

      <div className="p-4 flex-1 overflow-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium text-muted-foreground">WORKSPACES</h2>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setShowCreateForm(!showCreateForm)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {showCreateForm && (
          <div className="mb-6 border border-border rounded-lg p-4 bg-card">
            <CreateWorkspace />
          </div>
        )}

        <div className="space-y-1">
          {workspaces.length === 0 ? (
            <div className="text-sm text-muted-foreground py-8 text-center">
              No workspaces yet. Create one above.
            </div>
          ) : (
            workspaces.map((ws: any) => (
              <div
                key={ws.id}
                onClick={() => setActiveWorkspace(ws)}
                className={`px-3 py-2 rounded-md cursor-pointer text-sm font-medium transition-colors ${
                  activeWorkspace?.id === ws.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-accent'
                }`}
              >
                {ws.name}
              </div>
            ))
          )}
        </div>
      </div>

      {/* User Footer */}
      <div className="p-4 border-t border-border mt-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm font-medium">
            {user?.email?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 truncate">
            <p className="text-sm font-medium">{user?.email}</p>
            {activeWorkspace && (
              <p className="text-xs text-muted-foreground truncate">
                {activeWorkspace.name}
              </p>
            )}
          </div>
          <Button variant="ghost" size="icon" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}