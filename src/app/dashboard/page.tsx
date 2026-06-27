'use client';

import { useEffect } from 'react';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import { useProjectStore } from '@/stores/projectStore';
import CreateProject from '@/features/projects/CreateProject';
import { Button } from '@/components/ui/button';
import { Plus, FolderOpen } from 'lucide-react';
import type { Project } from '@/types';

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
      <div className="flex flex-col items-center justify-center h-[70vh]">
        <FolderOpen className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-semibold">No Workspace Selected</h2>
        <p className="text-muted-foreground mt-2">Select a workspace from the sidebar</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{activeWorkspace.name}</h1>
          <p className="text-muted-foreground mt-1">Projects</p>
        </div>
        
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Project
        </Button>
      </div>

      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border border-dashed border-border rounded-3xl bg-card/50">
          <FolderOpen className="h-20 w-20 text-muted-foreground mb-6" />
          <h3 className="text-xl font-medium">No projects yet</h3>
          <p className="text-muted-foreground mt-2 mb-8">Create your first project to get started</p>
          <div className="w-full max-w-md">
            <CreateProject />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project: Project) => (
            <div
              key={project.id}
              className="group border border-border hover:border-primary/30 bg-card rounded-2xl p-6 transition-all hover:shadow-md cursor-pointer"
            >
              <h3 className="font-semibold text-xl mb-3 line-clamp-2">{project.name}</h3>
              
              {project.description && (
                <p className="text-muted-foreground line-clamp-3 text-[15px] mb-6">
                  {project.description}
                </p>
              )}

              <div className="text-xs text-muted-foreground pt-4 border-t border-border">
                Created {new Date(project.created_at).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}