import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  ChevronDown, 
  Calendar, 
  User, 
  CircleDot, 
  Check, 
  UserCheck, 
  Clock, 
  X,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { statuses, priorities, users } from '../data/tasks';

export default function FilterToolbar({ 
  filters, 
  setFilters, 
  searchQuery, 
  setSearchQuery 
}) {
  const [openDropdown, setOpenDropdown] = useState(null); // 'status' | 'priority' | 'assignee' | 'date'
  const searchInputRef = useRef(null);

  // Keyboard shortcut listener (⌘K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleDropdown = (name) => {
    if (openDropdown === name) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(name);
    }
  };

  // Toggle multi-select status filter
  const handleStatusToggle = (statusId) => {
    const active = filters.status;
    const next = active.includes(statusId) 
      ? active.filter(id => id !== statusId)
      : [...active, statusId];
    setFilters({ ...filters, status: next });
  };

  // Toggle multi-select priority filter
  const handlePriorityToggle = (prioId) => {
    const active = filters.priority;
    const next = active.includes(prioId)
      ? active.filter(id => id !== prioId)
      : [...active, prioId];
    setFilters({ ...filters, priority: next });
  };

  // Toggle multi-select assignee filter
  const handleAssigneeToggle = (userName) => {
    const active = filters.assignee;
    const next = active.includes(userName)
      ? active.filter(name => name !== userName)
      : [...active, userName];
    setFilters({ ...filters, assignee: next });
  };

  // Toggle quick chip filter
  const handleQuickChipToggle = (chipKey) => {
    const active = filters.quickChips;
    const next = active.includes(chipKey)
      ? active.filter(c => c !== chipKey)
      : [...active, chipKey];
    setFilters({ ...filters, quickChips: next });
  };

  // Set date ranges
  const setDateRange = (start, end) => {
    setFilters({
      ...filters,
      startDate: start,
      endDate: end
    });
  };

  const handleClearDates = () => {
    setDateRange(null, null);
    setOpenDropdown(null);
  };

  return (
    <div className="border-b border-zinc-800/60 bg-[#090a0c] px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 select-none shrink-0 z-20 relative">
      
      {/* Invisible Backdrops to close dropdowns */}
      {openDropdown && (
        <div 
          className="fixed inset-0 z-10" 
          onClick={() => setOpenDropdown(null)}
        />
      )}

      {/* Left Area: Search Bar & Dropdowns */}
      <div className="flex flex-1 flex-wrap items-center gap-3 z-20">
        {/* Search Input */}
        <div className="relative w-full max-w-xs group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-500 group-focus-within:text-brand-400 transition-colors" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-14 py-1.5 bg-[#121316] hover:bg-[#16181c] focus:bg-[#121316] text-sm text-zinc-200 border border-zinc-800 focus:border-brand-500 rounded-md outline-none transition-all placeholder-zinc-500 shadow-sm"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[9px] font-sans font-medium text-zinc-500 bg-zinc-800/40 border border-zinc-700/40 rounded leading-none">
            Ctrl K
          </kbd>
        </div>

        {/* Status Dropdown */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('status')}
            className={`flex items-center gap-1.5 px-3 py-1.5 bg-[#121316] hover:bg-[#16181c] border text-xs font-medium rounded-md transition-all ${
              filters.status.length > 0 
                ? 'border-brand-500/50 text-brand-300 bg-brand-500/5' 
                : 'border-zinc-800 text-zinc-300'
            }`}
          >
            <CircleDot className="w-3.5 h-3.5 opacity-70" />
            <span>Status</span>
            {filters.status.length > 0 && (
              <span className="w-4 h-4 rounded-full bg-brand-500 text-white flex items-center justify-center text-[9px] font-bold">
                {filters.status.length}
              </span>
            )}
            <ChevronDown className="w-3 h-3 text-zinc-500" />
          </button>

          {openDropdown === 'status' && (
            <div className="absolute left-0 mt-1.5 w-48 rounded-lg bg-[#121316] border border-zinc-800 shadow-premium-dark p-1.5 z-20 space-y-0.5 animate-slide-up">
              <span className="block px-2.5 py-1 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Filter status</span>
              {statuses.map((stat) => {
                const isSelected = filters.status.includes(stat.id);
                return (
                  <button
                    key={stat.id}
                    onClick={() => handleStatusToggle(stat.id)}
                    className="flex items-center justify-between w-full px-2.5 py-1.5 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800/40 rounded-md transition-colors text-left"
                  >
                    <span className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${stat.color.split(' ')[0]}`}></span>
                      {stat.label}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-brand-400" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Priority Dropdown */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('priority')}
            className={`flex items-center gap-1.5 px-3 py-1.5 bg-[#121316] hover:bg-[#16181c] border text-xs font-medium rounded-md transition-all ${
              filters.priority.length > 0 
                ? 'border-brand-500/50 text-brand-300 bg-brand-500/5' 
                : 'border-zinc-800 text-zinc-300'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 opacity-70" />
            <span>Priority</span>
            {filters.priority.length > 0 && (
              <span className="w-4 h-4 rounded-full bg-brand-500 text-white flex items-center justify-center text-[9px] font-bold">
                {filters.priority.length}
              </span>
            )}
            <ChevronDown className="w-3 h-3 text-zinc-500" />
          </button>

          {openDropdown === 'priority' && (
            <div className="absolute left-0 mt-1.5 w-48 rounded-lg bg-[#121316] border border-zinc-800 shadow-premium-dark p-1.5 z-20 space-y-0.5 animate-slide-up">
              <span className="block px-2.5 py-1 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Filter priority</span>
              {priorities.map((prio) => {
                const isSelected = filters.priority.includes(prio.id);
                return (
                  <button
                    key={prio.id}
                    onClick={() => handlePriorityToggle(prio.id)}
                    className="flex items-center justify-between w-full px-2.5 py-1.5 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800/40 rounded-md transition-colors text-left"
                  >
                    <span className="flex items-center gap-2">
                      <span className={`font-semibold capitalize ${prio.color.split(' ')[0]}`}>{prio.label}</span>
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-brand-400" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Assignee Dropdown */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('assignee')}
            className={`flex items-center gap-1.5 px-3 py-1.5 bg-[#121316] hover:bg-[#16181c] border text-xs font-medium rounded-md transition-all ${
              filters.assignee.length > 0 
                ? 'border-brand-500/50 text-brand-300 bg-brand-500/5' 
                : 'border-zinc-800 text-zinc-300'
            }`}
          >
            <User className="w-3.5 h-3.5 opacity-70" />
            <span>Assignee</span>
            {filters.assignee.length > 0 && (
              <span className="w-4 h-4 rounded-full bg-brand-500 text-white flex items-center justify-center text-[9px] font-bold">
                {filters.assignee.length}
              </span>
            )}
            <ChevronDown className="w-3 h-3 text-zinc-500" />
          </button>

          {openDropdown === 'assignee' && (
            <div className="absolute left-0 mt-1.5 w-56 rounded-lg bg-[#121316] border border-zinc-800 shadow-premium-dark p-1.5 z-20 space-y-0.5 animate-slide-up">
              <span className="block px-2.5 py-1 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Filter assignee</span>
              {users.map((usr) => {
                const isSelected = filters.assignee.includes(usr.name);
                return (
                  <button
                    key={usr.name}
                    onClick={() => handleAssigneeToggle(usr.name)}
                    className="flex items-center justify-between w-full px-2.5 py-1.5 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800/40 rounded-md transition-colors text-left"
                  >
                    <span className="flex items-center gap-2">
                      <img src={usr.avatar} alt={usr.name} className="w-5 h-5 rounded-full object-cover" />
                      <span>{usr.name}</span>
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-brand-400" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Date Range Picker Dropdown */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('date')}
            className={`flex items-center gap-1.5 px-3 py-1.5 bg-[#121316] hover:bg-[#16181c] border text-xs font-medium rounded-md transition-all ${
              filters.startDate || filters.endDate
                ? 'border-brand-500/50 text-brand-300 bg-brand-500/5' 
                : 'border-zinc-800 text-zinc-300'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 opacity-70" />
            <span>Date Range</span>
            {(filters.startDate || filters.endDate) && (
              <span className="w-2 h-2 rounded-full bg-brand-500"></span>
            )}
            <ChevronDown className="w-3 h-3 text-zinc-500" />
          </button>

          {openDropdown === 'date' && (
            <div className="absolute left-0 mt-1.5 w-72 rounded-lg bg-[#121316] border border-zinc-800 shadow-premium-dark p-4 z-20 space-y-4 animate-slide-up text-left">
              <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-2">Select Date Range</span>
              
              {/* Date Presets */}
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => { setDateRange('2026-05-30', '2026-05-30'); setOpenDropdown(null); }}
                  className="px-2.5 py-1.5 bg-zinc-800/40 hover:bg-zinc-800 text-zinc-300 rounded text-[11px] font-medium transition-colors"
                >
                  Today (May 30)
                </button>
                <button
                  onClick={() => { setDateRange('2026-05-01', '2026-05-31'); setOpenDropdown(null); }}
                  className="px-2.5 py-1.5 bg-zinc-800/40 hover:bg-zinc-800 text-zinc-300 rounded text-[11px] font-medium transition-colors"
                >
                  This Month (May)
                </button>
                <button
                  onClick={() => { setDateRange('2026-05-24', '2026-05-30'); setOpenDropdown(null); }}
                  className="px-2.5 py-1.5 bg-zinc-800/40 hover:bg-zinc-800 text-zinc-300 rounded text-[11px] font-medium transition-colors"
                >
                  Past 7 Days
                </button>
                <button
                  onClick={() => { setDateRange('2026-06-01', '2026-06-07'); setOpenDropdown(null); }}
                  className="px-2.5 py-1.5 bg-zinc-800/40 hover:bg-zinc-800 text-zinc-300 rounded text-[11px] font-medium transition-colors"
                >
                  Next Week
                </button>
              </div>

              {/* Custom Date Inputs */}
              <div className="space-y-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-zinc-500 font-semibold uppercase">Start Date</label>
                  <input
                    type="date"
                    value={filters.startDate || ''}
                    onChange={(e) => setFilters({ ...filters, startDate: e.target.value || null })}
                    className="w-full bg-[#16181c] border border-zinc-800 rounded px-2.5 py-1.5 text-xs text-zinc-200 focus:border-brand-500 outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-zinc-500 font-semibold uppercase">End Date</label>
                  <input
                    type="date"
                    value={filters.endDate || ''}
                    onChange={(e) => setFilters({ ...filters, endDate: e.target.value || null })}
                    className="w-full bg-[#16181c] border border-zinc-800 rounded px-2.5 py-1.5 text-xs text-zinc-200 focus:border-brand-500 outline-none"
                  />
                </div>
              </div>

              {/* Footer buttons */}
              <div className="flex justify-between border-t border-zinc-800/60 pt-3">
                <button
                  onClick={handleClearDates}
                  className="text-xs font-semibold text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  Reset
                </button>
                <button
                  onClick={() => setOpenDropdown(null)}
                  className="px-2.5 py-1 bg-brand-600 hover:bg-brand-500 text-white rounded text-xs font-bold transition-all"
                >
                  Apply
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Area: Toggle Quick Chips / Tags */}
      <div className="flex items-center flex-wrap gap-2 z-20">
        {/* Quick Chip: Assigned to me */}
        <button
          onClick={() => handleQuickChipToggle('my_tasks')}
          className={`flex items-center gap-1.5 px-3 py-1.5 border text-xs font-medium rounded-full transition-all duration-150 select-none ${
            filters.quickChips.includes('my_tasks')
              ? 'bg-brand-500/10 border-brand-500/40 text-brand-300 shadow-glow shadow-brand-500/5'
              : 'bg-transparent border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span>Assigned to me</span>
        </button>

        {/* Quick Chip: Overdue Tasks */}
        <button
          onClick={() => handleQuickChipToggle('overdue')}
          className={`flex items-center gap-1.5 px-3 py-1.5 border text-xs font-medium rounded-full transition-all duration-150 select-none ${
            filters.quickChips.includes('overdue')
              ? 'bg-brand-500/10 border-brand-500/40 text-brand-300 shadow-glow shadow-brand-500/5'
              : 'bg-transparent border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Overdue</span>
        </button>
      </div>

    </div>
  );
}
