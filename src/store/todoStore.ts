import { create } from 'zustand';
import { Todo, Category, FilterType } from '../types/todo';
import { loadTodos, saveTodos, loadCategories, saveCategories } from '../utils/storage';

interface TodoStore {
  todos: Todo[];
  categories: Category[];
  filter: FilterType;
  darkMode: boolean;
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt' | 'completed'>) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleComplete: (id: string) => void;
  addCategory: (category: Omit<Category, 'id'>) => void;
  deleteCategory: (id: string) => void;
  setFilter: (filter: FilterType) => void;
  toggleDarkMode: () => void;
  getFilteredTodos: () => Todo[];
  getStats: () => { total: number; completed: number; rate: number };
}

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useTodoStore = create<TodoStore>((set, get) => ({
  todos: loadTodos(),
  categories: loadCategories(),
  filter: 'all',
  darkMode: localStorage.getItem('dark-mode') === 'true',

  addTodo: (todo) => {
    const newTodo: Todo = {
      ...todo,
      id: generateId(),
      createdAt: new Date().toISOString(),
      completed: false,
    };
    const todos = [...get().todos, newTodo];
    set({ todos });
    saveTodos(todos);
  },

  updateTodo: (id, updates) => {
    const todos = get().todos.map((t) => (t.id === id ? { ...t, ...updates } : t));
    set({ todos });
    saveTodos(todos);
  },

  deleteTodo: (id) => {
    const todos = get().todos.filter((t) => t.id !== id);
    set({ todos });
    saveTodos(todos);
  },

  toggleComplete: (id) => {
    const todos = get().todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    set({ todos });
    saveTodos(todos);
  },

  addCategory: (category) => {
    const newCategory: Category = { ...category, id: generateId() };
    const categories = [...get().categories, newCategory];
    set({ categories });
    saveCategories(categories);
  },

  deleteCategory: (id) => {
    const categories = get().categories.filter((c) => c.id !== id);
    set({ categories });
    saveCategories(categories);
  },

  setFilter: (filter) => set({ filter }),

  toggleDarkMode: () => {
    const darkMode = !get().darkMode;
    set({ darkMode });
    localStorage.setItem('dark-mode', String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  },

  getFilteredTodos: () => {
    const { todos, filter } = get();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const weekEnd = new Date(today);
    weekEnd.setDate(weekEnd.getDate() + 7);

    return todos.filter((todo) => {
      if (filter === 'completed') return todo.completed;
      if (filter === 'today') {
        const due = new Date(todo.dueDate);
        due.setHours(0, 0, 0, 0);
        return due.getTime() === today.getTime() && !todo.completed;
      }
      if (filter === 'week') {
        const due = new Date(todo.dueDate);
        return due >= today && due <= weekEnd && !todo.completed;
      }
      return true;
    });
  },

  getStats: () => {
    const { todos } = get();
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, rate };
  },
}));
