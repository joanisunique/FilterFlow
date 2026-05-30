import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import FilterToolbar from './components/FilterToolbar';
import ActiveFilters from './components/ActiveFilters';
import TaskTable from './components/TaskTable';
import TaskDetailModal from './components/TaskDetailModal';
import { tasks as initialTasks, users } from './data/tasks';
import { Layers, Search, Sparkles } from 'lucide-react';

const INITIAL_FILTERS = {
  status: [],
  priority: [],
  assignee: [],
  startDate: null,
  endDate: null,
  quickChips: []
};

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [activeProject, setActiveProject] = useState(null);
  const [activeNav, setActiveNav] = useState('my_issues'); // default view: my issues
  const [selectedTask, setSelectedTask] = useState(null);

  const currentUser = users[0]; // Joan Akinseinde

  // Helper to remove a single filter item
  const removeFilter = (key, value) => {
    if (key === 'startDate' || key === 'endDate') {
      setFilters(prev => ({ ...prev, [key]: null }));
    } else if (Array.isArray(filters[key])) {
      setFilters(prev => ({
        ...prev,
        [key]: prev[key].filter(item => item !== value)
      }));
    }
  };

  // Clear all filters, project search, and query
  const clearAllFilters = () => {
    setFilters(INITIAL_FILTERS);
    setSearchQuery('');
    setActiveProject(null);
    setActiveNav('all_views');
  };

  // Count user tasks for the sidebar badge
  const userTasksCount = useMemo(() => {
    return tasks.filter(t => t.assignee && t.assignee.name === currentUser.name && t.status !== 'done' && t.status !== 'canceled').length;
  }, [tasks, currentUser.name]);

  // Main filtering logic
  const filteredTasks = useMemo(() => {
    const today = '2026-05-30';

    return tasks.filter((task) => {
      // 1. Project Filter (Sidebar)
      if (activeProject && task.project !== activeProject) {
        return false;
      }

      // 2. Sidebar Navigation Filters
      if (activeNav === 'my_issues') {
        // Show issues assigned to the user that are NOT completed
        if (!task.assignee || task.assignee.name !== currentUser.name) return false;
        if (task.status === 'done' || task.status === 'canceled') return false;
      } else if (activeNav === 'inbox') {
        // Mock inbox issues: Urgent status or In Review needing feedback
        if (task.priority !== 'urgent' && task.status !== 'in_review') return false;
      }

      // 3. Global Search Input
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = task.title.toLowerCase().includes(query);
        const matchesDesc = task.description?.toLowerCase().includes(query) || false;
        const matchesId = task.id.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesId) {
          return false;
        }
      }

      // 4. Dropdown Filters
      if (filters.status.length > 0 && !filters.status.includes(task.status)) {
        return false;
      }

      if (filters.priority.length > 0 && !filters.priority.includes(task.priority)) {
        return false;
      }

      if (filters.assignee.length > 0) {
        if (!task.assignee || !filters.assignee.includes(task.assignee.name)) {
          return false;
        }
      }

      // 5. Date Range Filters
      if (filters.startDate && (!task.dueDate || task.dueDate < filters.startDate)) {
        return false;
      }
      if (filters.endDate && (!task.dueDate || task.dueDate > filters.endDate)) {
        return false;
      }

      // 6. Quick Chips
      if (filters.quickChips.includes('my_tasks')) {
        if (!task.assignee || task.assignee.name !== currentUser.name) {
          return false;
        }
      }
      if (filters.quickChips.includes('overdue')) {
        const isOverdue = task.dueDate && task.dueDate < today && task.status !== 'done' && task.status !== 'canceled';
        if (!isOverdue) return false;
      }

      return true;
    });
  }, [tasks, searchQuery, filters, activeProject, activeNav, currentUser.name]);

  // Handle task modification inside Detail Modal
  const handleUpdateTask = (taskId, updatedFields) => {
    setTasks(prevTasks => 
      prevTasks.map(t => t.id === taskId ? { ...t, ...updatedFields } : t)
    );
    // Sync the selectedTask object so the modal re-renders with fresh data
    setSelectedTask(prev => prev && prev.id === taskId ? { ...prev, ...updatedFields } : prev);
  };

  // Find the exact task reference to pass to the modal (to get fresh updates)
  const activeSelectedTask = useMemo(() => {
    if (!selectedTask) return null;
    return tasks.find(t => t.id === selectedTask.id) || null;
  }, [selectedTask, tasks]);

  return (
    <div className="h-full flex overflow-hidden relative font-sans text-zinc-100 bg-[#0b0c0e]">
      
      {/* Mesh gradients for modern background feeling */}
      <div className="mesh-bg"></div>

      {/* Sidebar Navigation */}
      <Sidebar 
        activeProject={activeProject} 
        setActiveProject={setActiveProject}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        userTasksCount={userTasksCount}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 z-10">
        
        {/* Top Header Row */}
        <header className="h-14 border-b border-zinc-800/60 bg-[#060708]/90 backdrop-blur px-6 flex items-center justify-between shrink-0 select-none">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-zinc-400">joanisunique</span>
            <span className="text-zinc-600 text-xs">/</span>
            <span className="text-sm font-bold text-zinc-100 flex items-center gap-1.5">
              FilterFlow
              <span className="inline-flex px-1.5 py-0.5 rounded bg-brand-500/10 border border-brand-500/20 text-[10px] text-brand-400 font-semibold uppercase tracking-wider">
                SaaS
              </span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-[11px] text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded font-medium">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              <span>Production Mode</span>
            </div>
          </div>
        </header>

        {/* Filters Toolbar */}
        <FilterToolbar 
          filters={filters}
          setFilters={setFilters}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Active Filters Row */}
        <ActiveFilters 
          filters={filters}
          removeFilter={removeFilter}
          clearAllFilters={clearAllFilters}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Results Area */}
        <div className="flex-1 flex flex-col min-h-0 relative">
          
          {/* Header Summary of Active list size */}
          <div className="px-6 py-2.5 bg-[#08090a] border-b border-zinc-900/60 text-xs font-medium text-zinc-500 flex items-center justify-between select-none">
            <span>
              Showing {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
              {activeProject ? ` in "${activeProject}"` : ' overall'}
            </span>
            <span>
              Sorted by Task ID (newest first)
            </span>
          </div>

          <TaskTable 
            tasks={filteredTasks}
            onSelectTask={setSelectedTask}
            selectedTaskId={selectedTask?.id}
            onResetFilters={clearAllFilters}
          />
        </div>
      </div>

      {/* Task Drawer details sheet */}
      {activeSelectedTask && (
        <TaskDetailModal 
          task={activeSelectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdateTask={handleUpdateTask}
        />
      )}
    </div>
  );
}
