import { Todo, Category } from '../types/todo';

const TODO_KEY = 'schedule-todo-todos';
const CATEGORY_KEY = 'schedule-todo-categories';

export const loadTodos = (): Todo[] => {
  try {
    const data = localStorage.getItem(TODO_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveTodos = (todos: Todo[]): void => {
  localStorage.setItem(TODO_KEY, JSON.stringify(todos));
};

export const loadCategories = (): Category[] => {
  try {
    const data = localStorage.getItem(CATEGORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveCategories = (categories: Category[]): void => {
  localStorage.setItem(CATEGORY_KEY, JSON.stringify(categories));
};
