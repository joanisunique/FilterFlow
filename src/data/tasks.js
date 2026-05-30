export const users = [
  { name: 'Joan Akinseinde', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', email: 'joan@filterflow.com' },
  { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', email: 'sarah.c@filterflow.com' },
  { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', email: 'marcus.v@filterflow.com' },
  { name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', email: 'alex.r@filterflow.com' },
  { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', email: 'elena.r@filterflow.com' },
];

export const projects = ['Core App', 'Vercel Deploy', 'Analytics Engine', 'Design System', 'API Integration'];

export const statuses = [
  { id: 'backlog', label: 'Backlog', color: 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20' },
  { id: 'todo', label: 'Todo', color: 'text-sky-400 bg-sky-500/10 border-sky-500/20' },
  { id: 'in_progress', label: 'In Progress', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
  { id: 'in_review', label: 'In Review', color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' },
  { id: 'done', label: 'Done', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
  { id: 'canceled', label: 'Canceled', color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' },
];

export const priorities = [
  { id: 'none', label: 'No Priority', color: 'text-zinc-500' },
  { id: 'low', label: 'Low', color: 'text-zinc-400' },
  { id: 'medium', label: 'Medium', color: 'text-sky-400 bg-sky-400/10' },
  { id: 'high', label: 'High', color: 'text-amber-500 bg-amber-500/10' },
  { id: 'urgent', label: 'Urgent', color: 'text-rose-500 bg-rose-500/10 border-rose-500/30' },
];

export const tasks = [
  {
    id: 'FF-101',
    title: 'Implement command palette and search shortcut (⌘K)',
    status: 'in_progress',
    priority: 'urgent',
    assignee: users[0], // Joan
    project: 'Core App',
    dueDate: '2026-06-02',
    createdAt: '2026-05-28',
    description: 'Create a global keyboard listener that triggers a sleek search command palette. Needs fuzzy-matching for page routes and issues.'
  },
  {
    id: 'FF-102',
    title: 'Configure vercel.json SPA rewrites & output directory',
    status: 'done',
    priority: 'high',
    assignee: users[1], // Sarah
    project: 'Vercel Deploy',
    dueDate: '2026-05-29',
    createdAt: '2026-05-25',
    description: 'Ensure Vite build exports to /dist, and write a vercel.json configuration to rewrite all routes to index.html for correct client-side SPA routing.'
  },
  {
    id: 'FF-103',
    title: 'Design premium glassmorphic filter panel dropdowns',
    status: 'in_review',
    priority: 'high',
    assignee: users[4], // Elena
    project: 'Design System',
    dueDate: '2026-05-31',
    createdAt: '2026-05-26',
    description: 'Design beautiful, fast dropdowns with backdrop blur, subtle borders, and smooth list transitions for category selectors.'
  },
  {
    id: 'FF-104',
    title: 'Optimize heavy render cycles on task card grid layout',
    status: 'todo',
    priority: 'medium',
    assignee: users[2], // Marcus
    project: 'Core App',
    dueDate: '2026-06-05',
    createdAt: '2026-05-27',
    description: 'Use React.memo or useMemo on filter computations to ensure smooth scrolling and filter responsiveness when displaying 100+ tasks.'
  },
  {
    id: 'FF-105',
    title: 'Draft API documentation for filter endpoints parameters',
    status: 'backlog',
    priority: 'low',
    assignee: users[3], // Alex
    project: 'API Integration',
    dueDate: '2026-06-15',
    createdAt: '2026-05-28',
    description: 'Document standard query parameters like ?status=in_progress&priority=high&search=auth for partner API integrations.'
  },
  {
    id: 'FF-106',
    title: 'Fix mobile responsiveness issues in sidebar logo alignment',
    status: 'done',
    priority: 'low',
    assignee: users[0], // Joan
    project: 'Design System',
    dueDate: '2026-05-27',
    createdAt: '2026-05-20',
    description: 'The FilterFlow logo overlaps with navigation icons on small screens. Fixed by hiding the sidebar text below 1024px width.'
  },
  {
    id: 'FF-107',
    title: 'Integrate multi-select filters logic in state manager',
    status: 'in_progress',
    priority: 'high',
    assignee: users[0], // Joan
    project: 'Core App',
    dueDate: '2026-05-29', // Overdue
    createdAt: '2026-05-24',
    description: 'Enable users to check multiple statuses (e.g. In Progress AND In Review) simultaneously. Fix the URL query parameters sync.'
  },
  {
    id: 'FF-108',
    title: 'Setup PostgreSQL indexing for rapid text-search query',
    status: 'todo',
    priority: 'urgent',
    assignee: users[3], // Alex
    project: 'API Integration',
    dueDate: '2026-06-04',
    createdAt: '2026-05-25',
    description: 'Create gin indexes on task titles and descriptions. Search times are currently exceeding 400ms for large developer workspaces.'
  },
  {
    id: 'FF-109',
    title: 'Write unit tests for date range boundary filtering',
    status: 'in_review',
    priority: 'medium',
    assignee: users[1], // Sarah
    project: 'Core App',
    dueDate: '2026-05-30',
    createdAt: '2026-05-26',
    description: 'Ensure boundary dates are inclusive and timezone offsets do not cause off-by-one errors when querying issues across UTC.'
  },
  {
    id: 'FF-110',
    title: 'Build custom interactive calendar date picker popover',
    status: 'in_progress',
    priority: 'medium',
    assignee: users[4], // Elena
    project: 'Design System',
    dueDate: '2026-06-08',
    createdAt: '2026-05-28',
    description: 'Develop a lightweight, zero-dependency calendar picker allowing quick presets (Today, Yesterday, Last 7 Days, This Month).'
  },
  {
    id: 'FF-111',
    title: 'Research Vercel Edge Middleware for geo-based routing',
    status: 'backlog',
    priority: 'none',
    assignee: null,
    project: 'Vercel Deploy',
    dueDate: '2026-06-20',
    createdAt: '2026-05-29',
    description: 'Analyze potential speed improvements by serving dashboard config data from Vercel Edge Network locations closer to the client.'
  },
  {
    id: 'FF-112',
    title: 'Refactor state mutations into clean custom hook (useFilters)',
    status: 'done',
    priority: 'medium',
    assignee: users[2], // Marcus
    project: 'Core App',
    dueDate: '2026-05-25', // Overdue
    createdAt: '2026-05-18',
    description: 'Move filter toolbar variables, query debouncers, and URL syncer into a single hook to declutter App.jsx code.'
  },
  {
    id: 'FF-113',
    title: 'Incorporate dark/light mode toggle in sidebar controls',
    status: 'todo',
    priority: 'low',
    assignee: users[4], // Elena
    project: 'Design System',
    dueDate: '2026-06-10',
    createdAt: '2026-05-29',
    description: 'Hook up Tailwind dark class to localstorage setting. Style components to look fantastic under both light background and charcoal dark.'
  },
  {
    id: 'FF-114',
    title: 'Implement export to CSV option on active filter selections',
    status: 'todo',
    priority: 'medium',
    assignee: users[1], // Sarah
    project: 'Analytics Engine',
    dueDate: '2026-06-12',
    createdAt: '2026-05-29',
    description: 'Allow managers to export current list view as a CSV report, preserving headers for title, status, priority, due date, and assignee.'
  },
  {
    id: 'FF-115',
    title: 'Fix keyboard focus outlines for accessible tab navigations',
    status: 'canceled',
    priority: 'none',
    assignee: users[2], // Marcus
    project: 'Design System',
    dueDate: '2026-05-28',
    createdAt: '2026-05-22',
    description: 'Standard focus rings are too obtrusive on dark styling. Replace with subtle violet rings or offset outline offsets. Canceled as part of standard button audit.'
  }
];
