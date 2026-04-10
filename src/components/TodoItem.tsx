import { Check, Trash2, Edit2 } from 'lucide-react';
import { Todo } from '../types/todo';
import { useTodoStore } from '../store/todoStore';

interface TodoItemProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
}

const priorityColors = {
  high: 'border-l-red-500',
  medium: 'border-l-yellow-500',
  low: 'border-l-green-500',
};

export default function TodoItem({ todo, onEdit }: TodoItemProps) {
  const { toggleComplete, deleteTodo, categories } = useTodoStore();
  const category = categories.find((c) => c.id === todo.categoryId);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border-l-4
        ${priorityColors[todo.priority]} border border-gray-200 dark:border-gray-700
        transition-all hover:shadow-md`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => toggleComplete(todo.id)}
          className={`mt-1 w-6 h-6 rounded-full border-2 flex-shrink-0 transition-all
            ${todo.completed
              ? 'bg-green-500 border-green-500'
              : 'border-gray-300 dark:border-gray-500 hover:border-green-400'
            }`}
        >
          {todo.completed && <Check className="w-4 h-4 text-white" />}
        </button>

        <div className="flex-1 min-w-0">
          <h3
            className={`font-medium text-gray-800 dark:text-white
              ${todo.completed ? 'line-through text-gray-500' : ''}`}
          >
            {todo.title}
          </h3>
          {todo.description && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{todo.description}</p>
          )}
          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
            <span>{formatDate(todo.dueDate)}</span>
            {category && (
              <span
                className="px-2 py-0.5 rounded-full"
                style={{ backgroundColor: category.color + '20', color: category.color }}
              >
                {category.name}
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-1">
          <button
            onClick={() => onEdit(todo)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <Edit2 className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </button>
          <button
            onClick={() => deleteTodo(todo.id)}
            className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4 text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
}
