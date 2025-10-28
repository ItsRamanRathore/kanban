import { useState } from 'react';
import BoardColumn from '../BoardColumn/BoardColumn';
import type { Column, Task } from '../../types/kanban';

interface KanbanBoardProps {
  initialColumns: Column[];
  initialTasks: Record<string, Task>;
}

export default function KanbanBoard({ initialColumns, initialTasks }: KanbanBoardProps) {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [tasks, setTasks] = useState<Record<string, Task>>(initialTasks);

  const handleTaskDrop = (taskId: string, targetColumnId: string) => {
    // Remove task from all columns
    const updatedColumns = columns.map(col => ({
      ...col,
      taskIds: col.taskIds.filter(id => id !== taskId),
    }));

    // Add task to target column
    const targetColumn = updatedColumns.find(col => col.id === targetColumnId);
    if (targetColumn) {
      targetColumn.taskIds.push(taskId);
    }

    setColumns(updatedColumns);

    // Update task status
    setTasks(prev => ({
      ...prev,
      [taskId]: {
        ...prev[taskId],
        status: targetColumnId,
      },
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-neutral-100 to-neutral-50 p-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          Project Board
        </h1>
        <p className="text-neutral-600">
          Manage your tasks and track progress
        </p>
      </header>

      {/* Board */}
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-max">
          {columns.map(column => {
            const columnTasks = column.taskIds
              .map(id => tasks[id])
              .filter(Boolean);
            
            return (
              <BoardColumn
                key={column.id}
                column={column}
                tasks={columnTasks}
                onTaskDrop={handleTaskDrop}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
