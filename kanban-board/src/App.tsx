import { KanbanBoard } from './components/KanbanBoard'
import type { Task } from './components/KanbanBoard'
import './index.css'

function App() {
  const sampleTasks: Task[] = [
    {
      id: 'task-1',
      title: 'Implement drag and drop',
      description: 'Add drag & drop functionality to kanban cards using HTML5 API',
      column: 'todo',
      tags: ['frontend', 'feature'],
      assignee: 'JD',
      comments: 3,
      dueDate: 'Jan 20'
    },
    {
      id: 'task-2',
      title: 'Design task modal',
      description: 'Create modal component for editing task details',
      column: 'todo',
      tags: ['design', 'ui'],
      assignee: 'JS',
      comments: 1,
      dueDate: 'Jan 18'
    },
    {
      id: 'task-3',
      title: 'Setup TypeScript',
      description: 'Configure TypeScript with strict mode and proper types',
      column: 'in-progress',
      tags: ['setup', 'typescript'],
      assignee: 'JD',
      comments: 5,
      dueDate: 'Jan 15'
    },
    {
      id: 'task-4',
      title: 'Create project structure',
      description: 'Setup folder structure and initial files for the project',
      column: 'done',
      tags: ['setup'],
      assignee: 'JS',
      comments: 2,
      dueDate: 'Jan 9'
    },
    {
      id: 'task-5',
      title: 'Install dependencies',
      description: 'Add all required npm packages and configure build tools',
      column: 'done',
      tags: ['setup'],
      assignee: 'JD',
      comments: 0,
      dueDate: 'Jan 8'
    },
    {
      id: 'task-6',
      title: 'Write unit tests',
      description: 'Add test coverage for drag-drop and search functionality',
      column: 'review',
      tags: ['testing', 'qa'],
      assignee: 'MK',
      comments: 4,
      dueDate: 'Jan 25'
    }
  ]

  const handleTaskMove = (taskId: string, fromColumn: string, toColumn: string) => {
    console.log(`Task ${taskId} moved from ${fromColumn} to ${toColumn}`)
  }

  return <KanbanBoard initialTasks={sampleTasks} onTaskMove={handleTaskMove} showSearch showFilter />
}

export default App