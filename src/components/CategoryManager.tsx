import { useState } from 'react';
import { Tag, Plus, Trash2, X } from 'lucide-react';
import { useTodoStore } from '../store/todoStore';

const colors = [
  '#ef4444', '#f97316', '#f59e0b', '#84cc16',
  '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6',
  '#6366f1', '#8b5cf6', '#a855f7', '#ec4899',
];

export default function CategoryManager() {
  const { categories, addCategory, deleteCategory } = useTodoStore();
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [color, setColor] = useState(colors[0]);

  const handleAdd = () => {
    if (!name.trim()) return;
    addCategory({ name: name.trim(), color });
    setName('');
    setColor(colors[0]);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 px-3 py-2 text-sm text-gray-600 dark:text-gray-300
          hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
      >
        <Tag className="w-4 h-4" />
        分类
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg
          border border-gray-200 dark:border-gray-700 p-4 w-64 z-40">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-medium text-gray-800 dark:text-white">管理分类</h3>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>

          <div className="space-y-2 mb-4">
            {categories.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-700"
              >
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: c.color }} />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{c.name}</span>
                </div>
                <button
                  onClick={() => deleteCategory(c.id)}
                  className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="分类名称"
              className="flex-1 px-2 py-1 text-sm border border-gray-300 dark:border-gray-600
                rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
            />
            <button
              onClick={handleAdd}
              className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1 mt-2">
            {colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`w-6 h-6 rounded transition-transform ${color === c ? 'ring-2 ring-offset-2 ring-blue-500 scale-110' : ''}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
