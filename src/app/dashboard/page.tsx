'use client';

import { useEffect } from 'react';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import { useProjectStore } from '@/stores/projectStore';
import CreateProject from '@/features/projects/CreateProject';
import { Button } from '@/components/ui/button';
import { Plus, FolderOpen } from 'lucide-react';

export default function DashboardPage() {
  const { activeWorkspace } = useWorkspaceStore();
  const { projects, fetchProjects } = useProjectStore();

  useEffect(() => {
    if (activeWorkspace) {
      fetchProjects(activeWorkspace.id);
    }
  }, [activeWorkspace, fetchProjects]);

  if (!activeWorkspace) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <FolderOpen className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-semibold mb-2">No Workspace Selected</h2>
        <p className="text-muted-foreground">Please select or create a workspace from the sidebar</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{activeWorkspace.name}</h1>
          <p className="text-muted-foreground">Projects</p>
        </div>
        
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Project
        </Button>
      </div>

      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border border-dashed border-border rounded-2xl">
          <FolderOpen className="h-20 w-20 text-muted-foreground mb-6" />
          <h3 className="text-xl font-medium mb-2">No projects yet</h3>
          <p className="text-muted-foreground mb-6 max-w-sm text-center">
            Create your first project inside <span className="font-medium">{activeWorkspace.name}</span>
          </p>
          <CreateProject />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project: any) => (
            <div
              key={project.id}
              className="border border-border rounded-2xl p-6 hover:shadow-md transition-all cursor-pointer bg-card"
            >
              <h3 className="font-semibold text-xl mb-2">{project.name}</h3>
              {project.description && (
                <p className="text-muted-foreground line-clamp-2 mb-4">
                  {project.description}
                </p>
              )}
              <div className="text-xs text-muted-foreground">
                Created {new Date(project.created_at).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}