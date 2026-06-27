'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function CreateWorkspace() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);

    const slug = name.toLowerCase().replace(/\s+/g, '-');

    const { error } = await supabase
      .from('workspaces')
      .insert({
        name: name.trim(),
        slug,
        owner_id: (await supabase.auth.getUser()).data.user?.id,
      });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Workspace created successfully!');
      setName('');
      // We'll refresh the list later
      window.location.reload(); // Temporary refresh (we'll improve later)
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleCreate} className="space-y-4">
      <div>
        <Label htmlFor="name" className='mb-4'>Workspace Name</Label>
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