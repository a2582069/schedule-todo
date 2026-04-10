import { Moon, Sun } from 'lucide-react';
import { useTodoStore } from '../store/todoStore';

export default function ThemeToggle() {
  const { darkMode, toggleDarkMode } = useTodoStore();

  return (
    <button
      onClick={toggleDarkMode}
      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
      title={darkMode ? '切换亮色模式' : '切换暗色模式'}
    >
      {darkMode ? (
        <Sun className="w-5 h-5 text-yellow-500" />
      ) : (
        <Moon className="w-5 h-5 text-gray-600" />
      )}
    </button>
  );
}
