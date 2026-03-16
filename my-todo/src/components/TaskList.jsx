import { useState } from "react";

const priorityConfig = {
  HIGH: { label: "High", color: "text-rose-500", dot: "bg-rose-500" },
  MEDIUM: { label: "Medium", color: "text-amber-500", dot: "bg-amber-400" },
  LOW: { label: "Low", color: "text-emerald-500", dot: "bg-emerald-500" },
};

function TaskItem({ task, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description || "");
  const [editPriority, setEditPriority] = useState(task.priority || "MEDIUM");
  const [deleting, setDeleting] = useState(false);

  const pConf = priorityConfig[task.priority] || priorityConfig.MEDIUM;

  const handleSave = async () => {
    if (!editTitle.trim()) return;
    await onUpdate(task.id, { ...task, title: editTitle.trim(), description: editDesc.trim(), priority: editPriority });
    setEditing(false);
  };

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete(task.id);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  if (editing) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-2xl border-2 border-indigo-300 dark:border-indigo-600 p-4 space-y-3 shadow-md">
        <input
          autoFocus
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
          className="w-full text-sm font-semibold text-slate-800 dark:text-white bg-transparent border-b border-slate-200 dark:border-slate-700 pb-1 outline-none"
        />
        <textarea
          value={editDesc}
          onChange={(e) => setEditDesc(e.target.value)}
          rows={2}
          placeholder="Description..."
          className="w-full text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 outline-none resize-none"
        />
        <div className="flex items-center gap-2">
          {["LOW", "MEDIUM", "HIGH"].map((p) => (
            <button
              key={p}
              onClick={() => setEditPriority(p)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg border transition-all ${
                editPriority === p
                  ? `${priorityConfig[p].color} border-current bg-current/5`
                  : "border-slate-200 dark:border-slate-700 text-slate-400"
              }`}
            >
              {p.charAt(0) + p.slice(1).toLowerCase()}
            </button>
          ))}
          <div className="ml-auto flex gap-2">
            <button onClick={() => setEditing(false)} className="px-3 py-1.5 text-xs rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">Cancel</button>
            <button onClick={handleSave} className="px-3 py-1.5 text-xs rounded-lg bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-colors">Save</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`group bg-white dark:bg-gray-900 rounded-2xl border transition-all duration-200 p-4 hover:shadow-md ${
      task.completed
        ? "border-slate-100 dark:border-slate-800 opacity-60"
        : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
    } ${deleting ? "scale-95 opacity-0 transition-all duration-300" : ""}`}>
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(task.id)}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200 ${
            task.completed
              ? "bg-indigo-500 border-indigo-500"
              : "border-slate-300 dark:border-slate-600 hover:border-indigo-400"
          }`}
        >
          {task.completed && (
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-sm font-semibold transition-all ${task.completed ? "line-through text-slate-400 dark:text-slate-600" : "text-slate-800 dark:text-white"}`}>
              {task.title}
            </span>
            <span className={`flex items-center gap-1 text-xs font-medium ${pConf.color}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${pConf.dot}`} />
              {pConf.label}
            </span>
          </div>
          {task.description && (
            <p className={`text-xs mt-1 ${task.completed ? "text-slate-300 dark:text-slate-700" : "text-slate-500 dark:text-slate-400"}`}>
              {task.description}
            </p>
          )}
          {task.createdAt && (
            <p className="text-xs text-slate-300 dark:text-slate-700 mt-1.5">{formatDate(task.createdAt)}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setEditing(true)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TaskList({ tasks, onToggle, onUpdate, onDelete }) {
  return (
    <div className="space-y-2.5">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </div>
  );
}