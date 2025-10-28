import { formatDate, isOverdue, getInitials } from '../../utils/helpers';
import type { Task } from '../../types/kanban';

interface TaskCardProps {
  task: Task;
  onOpen?: () => void;
}

export default function TaskCard({ task, onOpen }: TaskCardProps) {
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', task.id);
  };

  const priorityColors = {
    urgent: 'border-red-500 bg-red-50',
    high: 'border-orange-500 bg-orange-50',
    medium: 'border-yellow-500 bg-yellow-50',
    low: 'border-blue-500 bg-blue-50',
  };

  const priorityColor = priorityColors[task.priority as keyof typeof priorityColors] || '';

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={onOpen}
      className="group bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-all cursor-pointer border border-neutral-200 hover:border-neutral-300"
    >
      {/* Priority indicator */}
      {task.priority && (
        <div className="flex items-center gap-2 mb-3">
          <div className={`w-3 h-3 rounded-full ${
            task.priority === 'urgent' ? 'bg-red-500' :
            task.priority === 'high' ? 'bg-orange-500' :
            task.priority === 'medium' ? 'bg-yellow-500' :
            'bg-blue-500'
          }`} />
          <span className="text-xs font-medium text-neutral-600 uppercase tracking-wide">
            {task.priority}
          </span>
        </div>
      )}

      {/* Title */}
      <h3 className="font-semibold text-neutral-900 mb-2 line-clamp-2">
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="text-sm text-neutral-600 mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Tags */}
      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {task.tags.slice(0, 2).map(tag => (
            <span
              key={tag}
              className="text-xs px-2 py-1 bg-neutral-100 text-neutral-700 rounded-md"
            >
              {tag}
            </span>
          ))}
          {task.tags.length > 2 && (
            <span className="text-xs px-2 py-1 text-neutral-500">
              +{task.tags.length - 2}
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
        {/* Due date */}
        {task.dueDate && (
          <div className={`flex items-center gap-1 text-xs ${
            isOverdue(task.dueDate) ? 'text-red-600 font-medium' : 'text-neutral-500'
          }`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {formatDate(task.dueDate)}
          </div>
        )}

        {/* Assignee */}
        {task.assignee && (
          <div
            className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white text-xs font-semibold shadow-sm"
            title={task.assignee}
          >
            {getInitials(task.assignee)}
          </div>
        )}
      </div>
    </div>
  );
}
