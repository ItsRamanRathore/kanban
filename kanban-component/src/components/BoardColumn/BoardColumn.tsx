import { useState } from 'react';
import TaskCard from '../TaskCard/TaskCard';
import type { Column, Task } from '../../types/kanban';

interface BoardColumnProps {
  column: Column;
  tasks: Task[];
  onTaskDrop?: (taskId: string, columnId: string) => void;
}

export default function BoardColumn({ column, tasks, onTaskDrop }: BoardColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId && onTaskDrop) {
      onTaskDrop(taskId, column.id);
    }
  };

  return (
    <div className="flex-shrink-0 w-80">
      {/* Column Header */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: column.color }} />
            <h2 className="font-semibold text-neutral-900">{column.title}</h2>
          </div>
          <span className="px-2 py-0.5 bg-neutral-100 rounded-full text-xs font-medium text-neutral-600">
            {tasks.length}
          </span>
        </div>
        {column.maxTasks && (
          <p className="text-xs text-neutral-500">
            Limit: {tasks.length}/{column.maxTasks}
          </p>
        )}
      </div>

      {/* Tasks Container */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`bg-neutral-50 rounded-xl p-3 min-h-[500px] transition-colors ${
          isDragOver ? 'bg-primary-50 ring-2 ring-primary-300' : ''
        }`}
      >
        <div className="space-y-3">
          {tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 bg-neutral-200 rounded-full flex items-center justify-center mb-3">
                <svg className="w-8 h-8 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-sm text-neutral-500 font-medium">No tasks yet</p>
              <p className="text-xs text-neutral-400 mt-1">Drag tasks here</p>
            </div>
          ) : (
            tasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))
          )}
        </div>
      </div>

      {/* Add Task Button */}
      <button className="w-full mt-3 py-2 px-3 text-sm font-medium text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors flex items-center justify-center gap-2 border-2 border-dashed border-neutral-300 hover:border-neutral-400">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Add task
      </button>
    </div>
  );
}
