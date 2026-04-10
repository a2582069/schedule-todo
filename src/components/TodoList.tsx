import { Calendar } from 'lucide-react';
import { Todo } from '../types/todo';
import { useTodoStore } from '../store/todoStore';
import TodoItem from './TodoItem';

interface TodoListProps {
  onEdit: (todo: Todo) => void;
}

export default function TodoList({ onEdit }: TodoListProps) {
  const { getFilteredTodos } = useTodoStore();
  const todos = getFilteredTodos();

  const sortedTodos = [...todos].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });

  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <Calendar className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
        <p className="text-gray-500 dark:text-gray-400">暂无日程</p>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">点击上方按钮添加新日程</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sortedTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onEdit={onEdit} />
      ))}
    </div>
  );
}
