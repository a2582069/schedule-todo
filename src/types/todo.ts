export type Priority = 'high' | 'medium' | 'low';

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Todo {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: Priority;
  categoryId: string | null;
  completed: boolean;
  createdAt: string;
}

export type FilterType = 'all' | 'today' | 'week' | 'completed';
