import React from 'react';
import { 
  Inbox, 
  User, 
  Calendar,
  AlertTriangle,
  ChevronRight,
  TrendingDown
} from 'lucide-react';
import { statuses, priorities } from '../data/tasks';

export default function TaskTable({ 
  tasks, 
  onSelectTask, 
  selectedTaskId,
  onResetFilters 
}) {
  const today = '2026-05-30';

  const isOverdue = (dueDate, status) => {
    if (!dueDate) return false;
    return dueDate < today && status !== 'done' && status !== 'canceled';
  };

  const getPriorityLabel = (prioId) => {
    const p = priorities.find(x => x.id === prioId);
    return p ? p.label : prioId;
  };

  const getStatusLabel = (statusId) => {
    const s = statuses.find(x => x.id === statusId);
    return s ? s.label : statusId;
  };

  const projectBadgeColor = (proj) => {
    switch (proj) {
      case 'Core App': return 'text-violet-400 border-violet-500/20 bg-violet-500/5';
      case 'Vercel Deploy': return 'text-sky-400 border-sky-500/20 bg-sky-500/5';
      case 'Analytics Engine': return 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5';
      case 'Design System': return 'text-pink-400 border-pink-500/20 bg-pink-500/5';
      case 'API Integration': return 'text-amber-400 border-amber-500/20 bg-amber-500/5';
      default: return 'text-zinc-400 border-zinc-800 bg-zinc-800/10';
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-[#08090a] p-8 select-none animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4 text-zinc-600 shadow-glow shadow-zinc-800/20">
          <Inbox className="w-8 h-8" />
        </div>
        <h3 className="text-base font-bold text-zinc-300">No tasks found</h3>
        <p className="text-sm text-zinc-500 max-w-xs text-center mt-1">
          Try adjusting your filters or search terms to find what you are looking for.
        </p>
        <button
          onClick={onResetFilters}
          className="mt-5 px-4 py-2 bg-brand-600 hover:bg-brand-500 hover:scale-[1.02] text-white text-xs font-bold rounded-md transition-all shadow-glow shadow-brand-500/10 cursor-pointer"
        >
          Reset all filters
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto bg-[#08090a] relative select-none">
      <table className="w-full text-left border-collapse">
        <thead className="sticky top-0 bg-[#08090a]/90 backdrop-blur z-10 border-b border-zinc-800/60">
          <tr className="text-zinc-500 text-[10px] font-bold uppercase tracking-wider">
            <th className="py-3 px-6 w-24">ID</th>
            <th className="py-3 px-4">Title</th>
            <th className="py-3 px-4 w-36">Project</th>
            <th className="py-3 px-4 w-32">Status</th>
            <th className="py-3 px-4 w-28">Priority</th>
            <th className="py-3 px-4 w-36">Due Date</th>
            <th className="py-3 px-4 w-44">Assignee</th>
            <th className="py-3 px-4 w-12"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-900/60">
          {tasks.map((task) => {
            const overdue = isOverdue(task.dueDate, task.status);
            const isSelected = selectedTaskId === task.id;
            const statMatch = statuses.find(s => s.id === task.status);
            const prioMatch = priorities.find(p => p.id === task.priority);

            return (
              <tr 
                key={task.id}
                onClick={() => onSelectTask(task)}
                className={`group cursor-pointer transition-all duration-150 border-l-2 ${
                  isSelected 
                    ? 'bg-zinc-800/20 border-brand-500' 
                    : 'border-transparent hover:bg-zinc-900/30'
                }`}
              >
                {/* ID */}
                <td className="py-3 px-6 text-xs font-semibold text-zinc-500 group-hover:text-zinc-400">
                  {task.id}
                </td>

                {/* Title */}
                <td className="py-3 px-4">
                  <span className={`text-sm font-medium transition-colors ${
                    task.status === 'done' 
                      ? 'text-zinc-500 line-through' 
                      : isSelected ? 'text-brand-300' : 'text-zinc-200 group-hover:text-zinc-100'
                  }`}>
                    {task.title}
                  </span>
                </td>

                {/* Project */}
                <td className="py-3 px-4">
                  <span className={`inline-flex px-2.5 py-0.5 rounded text-[10px] font-semibold border ${projectBadgeColor(task.project)}`}>
                    {task.project}
                  </span>
                </td>

                {/* Status */}
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                    statMatch ? statMatch.color : 'text-zinc-400 bg-zinc-950 border-zinc-900'
                  }`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {getStatusLabel(task.status)}
                  </span>
                </td>

                {/* Priority */}
                <td className="py-3 px-4">
                  <span className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-semibold border border-zinc-800/40 ${
                    prioMatch ? prioMatch.color : 'text-zinc-400'
                  }`}>
                    {getPriorityLabel(task.priority)}
                  </span>
                </td>

                {/* Due Date */}
                <td className="py-3 px-4">
                  {task.dueDate ? (
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      overdue ? 'text-rose-500 font-semibold' : 'text-zinc-400'
                    }`}>
                      {overdue && <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />}
                      <Calendar className="w-3.5 h-3.5 opacity-60" />
                      {task.dueDate === today ? 'Today' : task.dueDate}
                    </span>
                  ) : (
                    <span className="text-zinc-600 text-xs">—</span>
                  )}
                </td>

                {/* Assignee */}
                <td className="py-3 px-4">
                  {task.assignee ? (
                    <div className="flex items-center gap-2">
                      <img 
                        src={task.assignee.avatar} 
                        alt={task.assignee.name} 
                        className="w-5.5 h-5.5 rounded-full object-cover border border-zinc-800"
                      />
                      <span className="text-xs text-zinc-300 group-hover:text-zinc-200 transition-colors truncate max-w-[120px]">
                        {task.assignee.name}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-zinc-600">
                      <div className="w-5.5 h-5.5 rounded-full border border-zinc-800 border-dashed flex items-center justify-center">
                        <User className="w-3 h-3 text-zinc-700" />
                      </div>
                      <span className="text-xs italic">Unassigned</span>
                    </div>
                  )}
                </td>

                {/* Chevron icon */}
                <td className="py-3 px-4 text-right">
                  <ChevronRight className="w-4 h-4 text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
