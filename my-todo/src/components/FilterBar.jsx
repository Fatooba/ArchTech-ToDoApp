export default function FilterBar({ filter, setFilter, tasks }) {
  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  const filters = [
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "completed", label: "Completed" },
  ];

  return (
    <div className="flex items-center gap-1.5 bg-white dark:bg-gray-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
      {filters.map((f) => (
        <button
          key={f.key}
          onClick={() => setFilter(f.key)}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold transition-all duration-200 ${
            filter === f.key
              ? "bg-indigo-500 text-white shadow-sm shadow-indigo-200 dark:shadow-indigo-900"
              : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
          }`}
        >
          {f.label}
          <span className={`px-1.5 py-0.5 rounded-md text-xs ${
            filter === f.key
              ? "bg-white/20 text-white"
              : "bg-slate-100 dark:bg-slate-800 text-slate-400"
          }`}>
            {counts[f.key]}
          </span>
        </button>
      ))}
    </div>
  );
}