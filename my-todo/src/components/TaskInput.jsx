import { useState } from "react";

const priorities = [
  { value: "LOW", label: "Low", color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-700" },
  { value: "MEDIUM", label: "Medium", color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-700" },
  { value: "HIGH", label: "High", color: "text-rose-500", bg: "bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-700" },
];

export default function TaskInput({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [expanded, setExpanded] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim()) return;
    setSubmitting(true);
    await onAdd(title.trim(), description.trim(), priority);
    setTitle("");
    setDescription("");
    setPriority("MEDIUM");
    setExpanded(false);
    setSubmitting(false);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-all duration-300">
      <div className="flex items-center gap-3 p-4">
        <div className="w-5 h-5 rounded-full border-2 border-indigo-300 dark:border-indigo-600 flex-shrink-0" />
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setExpanded(true)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Add a new task..."
          className="flex-1 bg-transparent text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 outline-none text-sm font-medium"
        />
        <button
          onClick={handleSubmit}
          disabled={!title.trim() || submitting}
          className="w-8 h-8 rounded-xl bg-indigo-500 disabled:bg-slate-200 dark:disabled:bg-slate-700 text-white flex items-center justify-center transition-all hover:bg-indigo-600 active:scale-95 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <div className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" />
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
          )}
        </button>
      </div>

      {expanded && (
        <div className="border-t border-slate-100 dark:border-slate-800 px-4 pb-4 pt-3 space-y-3 animate-in slide-in-from-top-2 duration-200">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a description (optional)..."
            rows={2}
            className="w-full text-sm text-slate-600 dark:text-slate-300 placeholder-slate-400 dark:placeholder-slate-600 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-indigo-300 dark:focus:border-indigo-600 resize-none transition-colors"
          />
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-400 dark:text-slate-500">Priority:</span>
            <div className="flex gap-1.5">
              {priorities.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setPriority(p.value)}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg border transition-all ${
                    priority === p.value
                      ? `${p.bg} ${p.color}`
                      : "bg-transparent border-slate-200 dark:border-slate-700 text-slate-400 hover:border-slate-300"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setExpanded(false)}
              className="ml-auto text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
            >
              Collapse
            </button>
          </div>
        </div>
      )}
    </div>
  );
}