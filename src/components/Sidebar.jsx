import React from 'react';
import { 
  Inbox, 
  Layers, 
  Settings, 
  ChevronDown, 
  Plus, 
  Sparkles,
  Bookmark,
  Bell,
  HelpCircle,
  FolderDot
} from 'lucide-react';
import { projects, users } from '../data/tasks';

export default function Sidebar({ 
  activeProject, 
  setActiveProject, 
  activeNav, 
  setActiveNav,
  userTasksCount
}) {
  const currentUser = users[0]; // Joan Akinseinde

  const navItems = [
    { id: 'inbox', label: 'Inbox', icon: Bell, badge: 3 },
    { id: 'my_issues', label: 'My Issues', icon: Layers, badge: userTasksCount },
    { id: 'all_views', label: 'Views', icon: Bookmark, badge: null },
    { id: 'settings', label: 'Settings', icon: Settings, badge: null },
  ];

  const projectColors = {
    'Core App': 'bg-violet-500 shadow-violet-500/30',
    'Vercel Deploy': 'bg-sky-500 shadow-sky-500/30',
    'Analytics Engine': 'bg-emerald-500 shadow-emerald-500/30',
    'Design System': 'bg-pink-500 shadow-pink-500/30',
    'API Integration': 'bg-amber-500 shadow-amber-500/30'
  };

  return (
    <aside className="w-64 border-r border-zinc-800 bg-[#060708] flex flex-col h-full select-none shrink-0">
      {/* Workspace Header */}
      <div className="p-4 flex items-center justify-between border-b border-zinc-800/60">
        <div className="flex items-center gap-2.5 px-1.5 py-1 rounded-md hover:bg-zinc-800/40 cursor-pointer transition-all duration-200 w-full group">
          <div className="w-6 h-6 rounded bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center shadow-glow shadow-brand-500/20 shrink-0">
            <Layers className="w-3.5 h-3.5 text-white" />
          </div>
          <div className="flex flex-col text-left overflow-hidden">
            <span className="text-xs font-semibold text-zinc-400 leading-tight">Workspace</span>
            <span className="text-sm font-bold text-zinc-100 truncate flex items-center gap-1">
              FilterFlow
              <ChevronDown className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
            </span>
          </div>
        </div>
      </div>

      {/* Nav List */}
      <div className="p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveNav(item.id);
                if (item.id === 'my_issues') {
                  // If clicking My Issues, we filter project and user automatically in the parent logic
                }
              }}
              className={`flex items-center justify-between w-full px-3 py-2 text-sm rounded-md transition-all duration-150 ${
                isActive 
                  ? 'bg-zinc-800/60 text-zinc-100 font-medium' 
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-brand-400' : 'text-zinc-500'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge !== null && item.badge > 0 && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                  isActive ? 'bg-brand-500/20 text-brand-300' : 'bg-zinc-800 text-zinc-400'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Spacer / Divider */}
      <div className="px-4 py-2">
        <div className="h-px bg-zinc-800/40"></div>
      </div>

      {/* Projects Section */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-4">
        <div>
          <div className="flex items-center justify-between px-3 text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
            <span>Projects</span>
            <button className="text-zinc-500 hover:text-zinc-300 p-0.5 rounded transition-colors hover:bg-zinc-800/40">
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-0.5">
            {/* "All Projects" selection */}
            <button
              onClick={() => setActiveProject(null)}
              className={`flex items-center gap-2.5 w-full px-3 py-1.5 text-sm rounded-md transition-all duration-150 text-left ${
                activeProject === null
                  ? 'bg-zinc-800/40 text-zinc-100 font-medium'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40'
              }`}
            >
              <FolderDot className="w-4 h-4 text-zinc-500 shrink-0" />
              <span>All Projects</span>
            </button>

            {projects.map((proj) => {
              const isSelected = activeProject === proj;
              const colorClass = projectColors[proj] || 'bg-zinc-500';
              return (
                <button
                  key={proj}
                  onClick={() => setActiveProject(proj)}
                  className={`flex items-center justify-between w-full px-3 py-1.5 text-sm rounded-md transition-all duration-150 text-left ${
                    isSelected
                      ? 'bg-zinc-800/40 text-zinc-100 font-medium'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${colorClass} shadow-sm`}></span>
                    <span className="truncate">{proj}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* User Section / Footer */}
      <div className="p-3 border-t border-zinc-800/60 bg-[#040506] flex items-center justify-between">
        <div className="flex items-center gap-3 overflow-hidden cursor-pointer p-1 rounded-md hover:bg-zinc-800/30 transition-colors w-full group">
          <img 
            src={currentUser.avatar} 
            alt={currentUser.name} 
            className="w-8 h-8 rounded-full object-cover border border-zinc-700/60 shadow-sm"
          />
          <div className="flex flex-col text-left overflow-hidden">
            <span className="text-sm font-medium text-zinc-200 group-hover:text-zinc-100 transition-colors truncate">
              {currentUser.name}
            </span>
            <span className="text-[10px] text-zinc-500 truncate">
              {currentUser.email}
            </span>
          </div>
        </div>
        <button className="text-zinc-500 hover:text-zinc-300 p-1.5 rounded-md hover:bg-zinc-800/40 transition-all shrink-0">
          <HelpCircle className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
