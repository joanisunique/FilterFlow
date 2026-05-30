import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  User, 
  Tag, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  MessageSquare, 
  Send 
} from 'lucide-react';
import { statuses, priorities, users, projects } from '../data/tasks';

export default function TaskDetailModal({ 
  task, 
  onClose, 
  onUpdateTask 
}) {
  const [commentInput, setCommentInput] = useState('');
  const [comments, setComments] = useState([
    { id: 1, author: users[1], time: '2 hours ago', text: 'Completed the baseline configs. I will monitor the CI/CD pipeline results.' },
    { id: 2, author: users[2], time: '1 hour ago', text: 'Make sure we double check routing on subfolders once this deploys.' }
  ]);

  if (!task) return null;

  const handleStatusChange = (e) => {
    onUpdateTask(task.id, { status: e.target.value });
  };

  const handlePriorityChange = (e) => {
    onUpdateTask(task.id, { priority: e.target.value });
  };

  const handleAssigneeChange = (e) => {
    const selectedUser = users.find(u => u.name === e.target.value) || null;
    onUpdateTask(task.id, { assignee: selectedUser });
  };

  const handleProjectChange = (e) => {
    onUpdateTask(task.id, { project: e.target.value });
  };

  const handleDateChange = (e) => {
    onUpdateTask(task.id, { dueDate: e.target.value || null });
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentInput.trim()) return;

    const newComment = {
      id: Date.now(),
      author: users[0], // Joan (current user)
      time: 'Just now',
      text: commentInput.trim()
    };

    setComments([...comments, newComment]);
    setCommentInput('');
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 transition-opacity" 
        onClick={onClose}
      />

      {/* Slide-out Drawer Panel */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-[460px] bg-[#0c0d10] border-l border-zinc-800/80 shadow-2xl z-40 flex flex-col animate-slide-in-right select-none text-left">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800/60 bg-[#07080a]">
          <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
            Task details &bull; {task.id}
          </span>
          <button 
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-1 rounded-md hover:bg-zinc-800/60 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Title */}
          <div>
            <h2 className="text-lg font-bold text-zinc-100 leading-snug">
              {task.title}
            </h2>
            <p className="text-xs text-zinc-500 mt-1">
              Created on {task.createdAt}
            </p>
          </div>

          {/* Properties Grid */}
          <div className="bg-[#121316]/50 border border-zinc-800/60 rounded-xl p-4 space-y-3.5">
            <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1">Properties</h3>
            
            {/* Project Selection */}
            <div className="grid grid-cols-3 items-center text-xs">
              <span className="text-zinc-500 font-medium">Project</span>
              <select 
                value={task.project} 
                onChange={handleProjectChange}
                className="col-span-2 bg-[#121316] border border-zinc-800 text-zinc-300 rounded px-2 py-1 focus:border-brand-500 outline-none"
              >
                {projects.map(proj => (
                  <option key={proj} value={proj}>{proj}</option>
                ))}
              </select>
            </div>

            {/* Status Selection */}
            <div className="grid grid-cols-3 items-center text-xs">
              <span className="text-zinc-500 font-medium">Status</span>
              <select 
                value={task.status} 
                onChange={handleStatusChange}
                className="col-span-2 bg-[#121316] border border-zinc-800 text-zinc-300 rounded px-2 py-1 focus:border-brand-500 outline-none"
              >
                {statuses.map(stat => (
                  <option key={stat.id} value={stat.id}>{stat.label}</option>
                ))}
              </select>
            </div>

            {/* Priority Selection */}
            <div className="grid grid-cols-3 items-center text-xs">
              <span className="text-zinc-500 font-medium">Priority</span>
              <select 
                value={task.priority} 
                onChange={handlePriorityChange}
                className="col-span-2 bg-[#121316] border border-zinc-800 text-zinc-300 rounded px-2 py-1 focus:border-brand-500 outline-none"
              >
                {priorities.map(prio => (
                  <option key={prio.id} value={prio.id}>{prio.label}</option>
                ))}
              </select>
            </div>

            {/* Assignee Selection */}
            <div className="grid grid-cols-3 items-center text-xs">
              <span className="text-zinc-500 font-medium">Assignee</span>
              <select 
                value={task.assignee ? task.assignee.name : 'Unassigned'} 
                onChange={handleAssigneeChange}
                className="col-span-2 bg-[#121316] border border-zinc-800 text-zinc-300 rounded px-2 py-1 focus:border-brand-500 outline-none"
              >
                <option value="Unassigned">Unassigned</option>
                {users.map(usr => (
                  <option key={usr.name} value={usr.name}>{usr.name}</option>
                ))}
              </select>
            </div>

            {/* Due Date Selection */}
            <div className="grid grid-cols-3 items-center text-xs">
              <span className="text-zinc-500 font-medium">Due Date</span>
              <input 
                type="date" 
                value={task.dueDate || ''} 
                onChange={handleDateChange}
                className="col-span-2 bg-[#121316] border border-zinc-800 text-zinc-300 rounded px-2 py-1 focus:border-brand-500 outline-none"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Description</h3>
            <div className="text-sm text-zinc-300 leading-relaxed bg-[#121316]/20 border border-zinc-900/80 rounded-lg p-3.5 whitespace-pre-wrap">
              {task.description || 'No description provided.'}
            </div>
          </div>

          {/* Comments Section */}
          <div className="space-y-4 pt-4 border-t border-zinc-900">
            <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" />
              Comments ({comments.length})
            </h3>
            
            {/* Comments List */}
            <div className="space-y-3.5">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-3 text-xs leading-normal">
                  <img 
                    src={comment.author.avatar} 
                    alt={comment.author.name} 
                    className="w-6 h-6 rounded-full object-cover shrink-0 mt-0.5 border border-zinc-800"
                  />
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-zinc-300">{comment.author.name}</span>
                      <span className="text-[10px] text-zinc-500">{comment.time}</span>
                    </div>
                    <p className="text-zinc-400 bg-zinc-900/30 rounded-lg p-2.5 border border-zinc-800/30 whitespace-pre-wrap">
                      {comment.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Comment Form */}
            <form onSubmit={handleAddComment} className="flex gap-2 items-end pt-2">
              <input
                type="text"
                placeholder="Post a comment..."
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                className="flex-1 bg-[#121316] border border-zinc-800 text-xs text-zinc-300 rounded px-3 py-2 outline-none focus:border-brand-500 placeholder-zinc-600"
              />
              <button 
                type="submit"
                className="p-2 bg-brand-600 hover:bg-brand-500 hover:scale-[1.05] active:scale-[0.98] text-white rounded transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </>
  );
}
