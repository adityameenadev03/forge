'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useWorkspaceStore } from '@/stores/workspaceStore';

export default function CreateWorkspace() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const supabase = createClient();
  const { addWorkspace, fetchWorkspaces } = useWorkspaceStore();

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);

    const slug = name.toLowerCase().replace(/\s+/g, '-');

    const { data: { user } } = await supabase.auth.getUser();

    const { data, error } = await supabase
      .from('workspaces')
      .insert({
        name: name.trim(),
        slug,
        owner_id: user?.id,
      })
      .select()
      .single();

    if (error) {
      toast.error(error.message);
    } else if (data) {
      toast.success('Workspace created successfully!');
      addWorkspace(data);        // Optimistic update
      setName('');
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleCreate} className="space-y-4">
      <div>
        <Label htmlFor="name">Workspace Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Personal Projects"
          required
        />
      </div>
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? 'Creating...' : 'Create Workspace'}
      </Button>
    </form>
  );
}