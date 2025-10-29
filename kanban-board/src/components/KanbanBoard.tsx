import { useState } from 'react'

// defining what a task looks like
export interface Task {
  id: string
  title: string
  description: string
  column: string
  tags: string[]
  assignee: string
  comments: number
  dueDate: string
}

// defining the columns
export interface Column {
  id: string
  title: string
  maxTasks: number
  bgColor: string
}

// component props
interface KanbanBoardProps {
  initialTasks?: Task[]
  initialColumns?: Column[]
  onTaskMove?: (taskId: string, fromColumn: string, toColumn: string) => void
  showSearch?: boolean
  showFilter?: boolean
}

// main kanban board component
export function KanbanBoard({
  initialTasks = [],
  initialColumns = [
    { id: 'todo', title: 'To Do', maxTasks: 10, bgColor: 'bg-gray-50' },
    { id: 'in-progress', title: 'In Progress', maxTasks: 5, bgColor: 'bg-blue-50' },
    { id: 'review', title: 'Review', maxTasks: 0, bgColor: 'bg-yellow-50' },
    { id: 'done', title: 'Done', maxTasks: 0, bgColor: 'bg-green-50' },
  ],
  onTaskMove,
  showSearch = true,
  showFilter = true
}: KanbanBoardProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [columns] = useState<Column[]>(initialColumns)
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [draggedTask, setDraggedTask] = useState<string | null>(null)
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<Partial<Task>>({})

  // handle adding a new task
  const handleAddTask = (columnId: string) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: 'New Task',
      description: 'Click to edit description',
      column: columnId,
      tags: [],
      assignee: 'UN',
      comments: 0,
      dueDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
    setTasks([...tasks, newTask])
  }

  // handle editing a task
  const handleEditTask = (task: Task) => {
    setEditingTaskId(task.id)
    setEditForm({
      title: task.title,
      description: task.description,
      tags: task.tags,
      assignee: task.assignee,
      dueDate: task.dueDate
    })
  }

  // handle saving edited task
  const handleSaveTask = () => {
    if (!editingTaskId) return
    
    setTasks(tasks.map(task => 
      task.id === editingTaskId 
        ? { ...task, ...editForm }
        : task
    ))
    setEditingTaskId(null)
    setEditForm({})
  }

  // handle canceling edit
  const handleCancelEdit = () => {
    setEditingTaskId(null)
    setEditForm({})
  }

  // handle deleting a task
  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId))
  }

  // handle when user starts dragging a task
  const handleDragStart = (taskId: string) => {
    setDraggedTask(taskId)
  }

  // allow dropping
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  // handle when task is dropped in a new column
  const handleDrop = (columnId: string) => {
    if (draggedTask) {
      const task = tasks.find(t => t.id === draggedTask)
      const oldColumn = task?.column
      
      setTasks(tasks.map(task =>
        task.id === draggedTask ? { ...task, column: columnId } : task
      ))
      
      if (onTaskMove && oldColumn) {
        onTaskMove(draggedTask, oldColumn, columnId)
      }
      
      setDraggedTask(null)
    }
  }

  // get avatar color based on initials
  const getAssigneeColor = (assignee: string) => {
    const colors: { [key: string]: string } = {
      'SJ': 'bg-indigo-500',
      'MC': 'bg-blue-500',
      'DR': 'bg-purple-500',
      'EP': 'bg-pink-500',
      'AT': 'bg-indigo-600',
      'JD': 'bg-teal-500',
      'JS': 'bg-orange-500',
      'MK': 'bg-green-500'
    }
    return colors[assignee] || 'bg-gray-500'
  }

  // search through tasks
  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="min-h-screen bg-white" role="main" aria-label="Kanban Board">
      {(showSearch || showFilter) && (
        <div className="border-b border-gray-200 bg-white">
          <div className="max-w-[1600px] mx-auto px-6 py-4">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold text-gray-900">Kanban Board</h1>
              
              {showFilter && (
                <button 
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg border border-gray-300"
                  aria-label="Filter tasks"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filter
                </button>
              )}
            </div>
            
            {showSearch && (
              <div className="relative">
                <label htmlFor="task-search" className="sr-only">Search tasks</label>
                <svg 
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                  />
                </svg>
                <input
                  id="task-search"
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  aria-label="Search tasks by title, description, or tags"
                />
              </div>
            )}
          </div>
        </div>
      )}

      <div className="max-w-[1600px] mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {columns.map((column) => {
            const columnTasks = filteredTasks.filter(t => t.column === column.id)
            const isOverLimit = column.maxTasks > 0 && columnTasks.length >= column.maxTasks
            
            return (
              <div
                key={column.id}
                className="flex flex-col"
                role="region"
                aria-label={`${column.title} column with ${columnTasks.length} tasks`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-semibold text-gray-700">
                      {column.title}
                    </h2>
                    <span className="text-xs text-gray-500" aria-live="polite">
                      {columnTasks.length} tasks
                      {column.maxTasks > 0 && (
                        <span className="ml-1">Max: {column.maxTasks}</span>
                      )}
                    </span>
                    {isOverLimit && (
                      <span className="text-xs text-red-600 font-medium" role="alert">
                        (Limit reached)
                      </span>
                    )}
                  </div>
                  <button 
                    className="text-gray-400 hover:text-gray-600"
                    aria-label={`${column.title} column menu`}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                    </svg>
                  </button>
                </div>

                <div
                  className={`flex-1 ${column.bgColor} rounded-lg p-3 space-y-3 min-h-[400px]`}
                  onDragOver={handleDragOver}
                  onDrop={() => handleDrop(column.id)}
                  role="list"
                  aria-label={`${column.title} tasks`}
                >
                  {columnTasks.length === 0 && searchQuery && (
                    <p className="text-sm text-gray-500 text-center py-8">
                      No tasks match your search
                    </p>
                  )}
                  
                  {columnTasks.map(task => (
                    <div
                      key={task.id}
                      draggable={editingTaskId !== task.id}
                      onDragStart={() => handleDragStart(task.id)}
                      className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
                      role="listitem"
                      tabIndex={0}
                      aria-label={`Task: ${task.title}. ${task.description}. Assigned to ${task.assignee}. Due ${task.dueDate}`}
                    >
                      {editingTaskId === task.id ? (
                        // Edit mode
                        <div className="space-y-3">
                          <input
                            type="text"
                            value={editForm.title || ''}
                            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                            className="w-full px-2 py-1 text-sm font-semibold border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Task title"
                            aria-label="Edit task title"
                          />
                          
                          <textarea
                            value={editForm.description || ''}
                            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                            className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[60px]"
                            placeholder="Task description"
                            aria-label="Edit task description"
                          />
                          
                          <input
                            type="text"
                            value={editForm.tags?.join(', ') || ''}
                            onChange={(e) => setEditForm({ ...editForm, tags: e.target.value.split(',').map(t => t.trim()).filter(t => t) })}
                            className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Tags (comma separated)"
                            aria-label="Edit task tags"
                          />
                          
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={editForm.assignee || ''}
                              onChange={(e) => setEditForm({ ...editForm, assignee: e.target.value.substring(0, 2).toUpperCase() })}
                              className="w-20 px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                              placeholder="Assignee"
                              maxLength={2}
                              aria-label="Edit assignee initials"
                            />
                            
                            <input
                              type="text"
                              value={editForm.dueDate || ''}
                              onChange={(e) => setEditForm({ ...editForm, dueDate: e.target.value })}
                              className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                              placeholder="Due date"
                              aria-label="Edit due date"
                            />
                          </div>
                          
                          <div className="flex gap-2">
                            <button
                              onClick={handleSaveTask}
                              className="flex-1 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                              aria-label="Save changes"
                            >
                              Save
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="flex-1 px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-gray-500"
                              aria-label="Cancel editing"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        // View mode
                        <>
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-semibold text-gray-900 text-sm leading-snug flex-1">
                              {task.title}
                            </h3>
                            <div className="flex gap-1 ml-2">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleEditTask(task)
                                }}
                                className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                aria-label="Edit task"
                                title="Edit task"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  if (confirm(`Delete task "${task.title}"?`)) {
                                    handleDeleteTask(task.id)
                                  }
                                }}
                                className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                                aria-label="Delete task"
                                title="Delete task"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                          </div>

                          <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                            {task.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5 mb-3" role="list" aria-label="Task tags">
                            {task.tags.map((tag, index) => (
                              <span
                                key={index}
                                className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded"
                                role="listitem"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <div className="flex items-center gap-2">
                              <div 
                                className={`w-6 h-6 rounded-full ${getAssigneeColor(task.assignee)} flex items-center justify-center text-white text-xs font-medium`}
                                role="img"
                                aria-label={`Assigned to ${task.assignee}`}
                              >
                                {task.assignee}
                              </div>
                              <div className="flex items-center gap-1" aria-label={`${task.comments} comments`}>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                </svg>
                                <span>{task.comments}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1" aria-label={`Due ${task.dueDate}`}>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span>{task.dueDate}</span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  ))}

                  <button 
                    onClick={() => handleAddTask(column.id)}
                    className="w-full py-3 text-sm text-gray-500 hover:text-gray-700 hover:bg-white/50 rounded-lg transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label={`Add task to ${column.title}`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add task
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Export the types for external use
export type { KanbanBoardProps }
