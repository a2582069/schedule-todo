import { useTodoStore } from '../store/todoStore';

export default function Stats() {
  const { getStats } = useTodoStore();
  const { total, completed, rate } = getStats();

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm text-center">
        <p className="text-2xl font-bold text-blue-500">{total}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">总日程</p>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm text-center">
        <p className="text-2xl font-bold text-green-500">{completed}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">已完成</p>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm text-center">
        <p className="text-2xl font-bold text-purple-500">{rate}%</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">完成率</p>
      </div>
    </div>
  );
}
