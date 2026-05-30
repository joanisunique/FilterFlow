import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import { statuses, priorities } from '../data/tasks';

export default function ActiveFilters({ 
  filters, 
  removeFilter, 
  clearAllFilters,
  searchQuery,
  setSearchQuery
}) {
  const hasActiveFilters = 
    searchQuery !== '' ||
    filters.status.length > 0 ||
    filters.priority.length > 0 ||
    filters.assignee.length > 0 ||
    filters.startDate !== null ||
    filters.endDate !== null ||
    filters.quickChips.length > 0;

  if (!hasActiveFilters) return null;

  return (
    <div className="flex items-center flex-wrap gap-2 px-6 py-3 bg-[#0b0c0e] border-b border-zinc-800/60 select-none animate-fade-in shrink-0">
      <span className="text-xs font-semibold text-zinc-500 mr-1.5">Active Filters:</span>

      {/* Search Query Pill */}
      {searchQuery && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300">
          <span className="text-zinc-500 font-medium">Search:</span>
          <span className="font-semibold text-zinc-200">"{searchQuery}"</span>
          <button 
            onClick={() => setSearchQuery('')}
            className="text-zinc-500 hover:text-zinc-300 transition-colors p-0.5 hover:bg-zinc-800 rounded"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      )}

      {/* Statuses Pills */}
      {filters.status.map((statusId) => {
        const match = statuses.find(s => s.id === statusId);
        return (
          <span 
            key={statusId}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300"
          >
            <span className="text-zinc-500 font-medium">Status:</span>
            <span className="font-semibold text-zinc-200">{match ? match.label : statusId}</span>
            <button 
              onClick={() => removeFilter('status', statusId)}
              className="text-zinc-500 hover:text-zinc-300 transition-colors p-0.5 hover:bg-zinc-800 rounded"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        );
      })}

      {/* Priority Pills */}
      {filters.priority.map((prioId) => {
        const match = priorities.find(p => p.id === prioId);
        return (
          <span 
            key={prioId}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300"
          >
            <span className="text-zinc-500 font-medium">Priority:</span>
            <span className={`font-semibold capitalize ${match ? match.color.split(' ')[0] : 'text-zinc-200'}`}>
              {match ? match.label : prioId}
            </span>
            <button 
              onClick={() => removeFilter('priority', prioId)}
              className="text-zinc-500 hover:text-zinc-300 transition-colors p-0.5 hover:bg-zinc-800 rounded"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        );
      })}

      {/* Assignee Pills */}
      {filters.assignee.map((name) => (
        <span 
          key={name}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300"
        >
          <span className="text-zinc-500 font-medium">Assignee:</span>
          <span className="font-semibold text-zinc-200">{name}</span>
          <button 
            onClick={() => removeFilter('assignee', name)}
            className="text-zinc-500 hover:text-zinc-300 transition-colors p-0.5 hover:bg-zinc-800 rounded"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}

      {/* Date Range Pill */}
      {(filters.startDate || filters.endDate) && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300">
          <span className="text-zinc-500 font-medium">Date:</span>
          <span className="font-semibold text-zinc-200">
            {filters.startDate ? filters.startDate : 'Anytime'} to {filters.endDate ? filters.endDate : 'Anytime'}
          </span>
          <button 
            onClick={() => {
              removeFilter('startDate', null);
              removeFilter('endDate', null);
            }}
            className="text-zinc-500 hover:text-zinc-300 transition-colors p-0.5 hover:bg-zinc-800 rounded"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      )}

      {/* Quick Chips Pills */}
      {filters.quickChips.map((chip) => {
        const label = chip === 'my_tasks' ? 'Assigned to me' : chip === 'overdue' ? 'Overdue Tasks' : chip;
        return (
          <span 
            key={chip}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300"
          >
            <span className="font-semibold">{label}</span>
            <button 
              onClick={() => removeFilter('quickChips', chip)}
              className="text-brand-400 hover:text-brand-200 transition-colors p-0.5 hover:bg-brand-500/20 rounded"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        );
      })}

      {/* Clear All Button */}
      <button 
        onClick={clearAllFilters}
        className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded text-zinc-400 hover:text-white transition-colors hover:bg-zinc-800/40 cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" />
        <span>Clear all</span>
      </button>
    </div>
  );
}
