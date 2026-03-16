export default function StatsBar({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="bg-gradient-to-r from-indigo-500 to-violet-600 rounded-2xl p-5 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40">
      <div className="flex items-end justify-between mb-4">
        <div>
          <p className="text-indigo-200 text-xs font-medium uppercase tracking-wider">Progress</p>
          <p className="text-3xl font-bold mt-0.5">{pct}%</p>
        </div>
        <div className="text-right">
          <p className="text-indigo-200 text-xs">{done} of {total} tasks done</p>
          <p className="text-sm font-semibold mt-0.5">
            {pct === 100 && total > 0 ? "🎉 All done!" : pct >= 50 ? "💪 Halfway there!" : "🚀 Keep going!"}
          </p>
        </div>
      </div>
      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
        <div
          className="h-full bg-white rounded-full transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}