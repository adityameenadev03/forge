import type { AuthError, PostgrestError } from '@supabase/supabase-js';

// Auth & User
export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
}

// Profile (extends Supabase user)
export interface Profile extends User {
  created_at: string;
  updated_at: string;
}

// Workspace
export interface Workspace {
  id: string;
  name: string;
  slug: string;
  owner_id: string;
  created_at: string;
  updated_at: string;
}

// Project
export interface Project {
  id: string;
  workspace_id: string;
  name: string;
  description?: string | null;
  status: 'active' | 'archived';
  created_at: string;
  updated_at: string;
}

// Task (for future Kanban)
export interface Task {
  id: string;
  project_id: string;
  title: string;
  description?: string | null;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee_id?: string | null;
  due_date?: string | null;
  created_at: string;
  updated_at: string;
}

// Comment
export interface Comment {
  id: string;
  task_id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
}

// Common helper type for Supabase responses
export type DatabaseResponse<T> = {
  data: T | null;
  error: PostgrestError | AuthError | null;
};

export type { Database } from './database';