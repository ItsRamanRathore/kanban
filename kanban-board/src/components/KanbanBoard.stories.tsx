import type { Meta, StoryObj } from '@storybook/react'
import { KanbanBoard } from './KanbanBoard'
import type { Task } from './KanbanBoard'
import '../index.css'

const meta = {
  title: 'Components/KanbanBoard',
  component: KanbanBoard,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Drag-and-drop Kanban board component with custom columns and search'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    initialTasks: {
      description: 'Tasks to display',
      control: 'object'
    },
    initialColumns: {
      description: 'Column configuration',
      control: 'object'
    },
    onTaskMove: {
      description: 'Callback when task moves',
      action: 'taskMoved'
    },
    showSearch: {
      description: 'Show search bar',
      control: 'boolean'
    },
    showFilter: {
      description: 'Show filter button',
      control: 'boolean'
    }
  }
} satisfies Meta<typeof KanbanBoard>

export default meta
type Story = StoryObj<typeof meta>

const sampleTasks: Task[] = [
  {
    id: '1',
    title: 'Setup project structure',
    description: 'Create folder structure and install all necessary dependencies',
    column: 'done',
    tags: ['setup', 'backend'],
    assignee: 'SJ',
    comments: 3,
    dueDate: 'Oct 15'
  },
  {
    id: '2',
    title: 'Design database schema',
    description: 'Plan out tables, relationships, and indexes for optimal performance',
    column: 'done',
    tags: ['database', 'design'],
    assignee: 'MC',
    comments: 5,
    dueDate: 'Oct 18'
  },
  {
    id: '3',
    title: 'Build authentication API',
    description: 'Implement login and signup endpoints with JWT token authentication',
    column: 'in-progress',
    tags: ['api', 'security'],
    assignee: 'DR',
    comments: 2,
    dueDate: 'Oct 25'
  },
  {
    id: '4',
    title: 'Create user dashboard',
    description: 'Build the main dashboard UI with charts, stats, and user info',
    column: 'in-progress',
    tags: ['frontend', 'ui'],
    assignee: 'EP',
    comments: 1,
    dueDate: 'Oct 28'
  },
  {
    id: '5',
    title: 'Write unit tests',
    description: 'Add comprehensive test coverage for all API endpoints',
    column: 'review',
    tags: ['testing', 'qa'],
    assignee: 'AT',
    comments: 0,
    dueDate: 'Oct 30'
  }
]

// Story: Default board with all features
export const Default: Story = {
  args: {
    initialTasks: sampleTasks,
    showSearch: true,
    showFilter: true
  }
}

// Story: Empty board - good for showing initial state
export const Empty: Story = {
  args: {
    initialTasks: [],
    showSearch: true,
    showFilter: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty board state - useful for first-time users or when all tasks are completed'
      }
    }
  }
}

// Story: Without search - minimal UI
export const WithoutSearch: Story = {
  args: {
    initialTasks: sampleTasks,
    showSearch: false,
    showFilter: false
  },
  parameters: {
    docs: {
      description: {
        story: 'Kanban board with search and filter disabled for a cleaner, simpler interface'
      }
    }
  }
}

// Story: Custom columns - only 3 columns
export const CustomColumns: Story = {
  args: {
    initialTasks: [
      { ...sampleTasks[0], column: 'backlog' },
      { ...sampleTasks[1], column: 'backlog' },
      { ...sampleTasks[2], column: 'active' },
      { ...sampleTasks[3], column: 'active' },
      { ...sampleTasks[4], column: 'completed' }
    ],
    initialColumns: [
      { id: 'backlog', title: 'Backlog', maxTasks: 0, bgColor: 'bg-gray-50' },
      { id: 'active', title: 'Active Sprint', maxTasks: 3, bgColor: 'bg-blue-50' },
      { id: 'completed', title: 'Completed', maxTasks: 0, bgColor: 'bg-green-50' }
    ],
    showSearch: true,
    showFilter: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Custom column configuration with only 3 columns and different names. Shows WIP limit on Active Sprint.'
      }
    }
  }
}

// Story: Many tasks - stress test the UI
export const ManyTasks: Story = {
  args: {
    initialTasks: [
      ...sampleTasks,
      {
        id: '6',
        title: 'Optimize database queries',
        description: 'Add indexes and optimize slow queries',
        column: 'todo',
        tags: ['performance', 'database'],
        assignee: 'SJ',
        comments: 0,
        dueDate: 'Nov 1'
      },
      {
        id: '7',
        title: 'Add error logging',
        description: 'Implement comprehensive error logging system',
        column: 'todo',
        tags: ['backend', 'monitoring'],
        assignee: 'MC',
        comments: 1,
        dueDate: 'Nov 3'
      },
      {
        id: '8',
        title: 'Design mobile UI',
        description: 'Create responsive designs for mobile screens',
        column: 'in-progress',
        tags: ['design', 'mobile'],
        assignee: 'DR',
        comments: 4,
        dueDate: 'Oct 29'
      },
      {
        id: '9',
        title: 'Implement notifications',
        description: 'Add email and push notification system',
        column: 'todo',
        tags: ['feature', 'backend'],
        assignee: 'EP',
        comments: 0,
        dueDate: 'Nov 5'
      },
      {
        id: '10',
        title: 'Security audit',
        description: 'Perform comprehensive security review',
        column: 'review',
        tags: ['security', 'audit'],
        assignee: 'AT',
        comments: 2,
        dueDate: 'Nov 2'
      }
    ],
    showSearch: true,
    showFilter: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Board with many tasks to demonstrate scrolling and layout with more content'
      }
    }
  }
}

// Story: Single column focus - only todo items
export const TodoColumnOnly: Story = {
  args: {
    initialTasks: sampleTasks.filter(task => task.column === 'todo').length > 0 
      ? sampleTasks.filter(task => task.column === 'todo')
      : [
        {
          id: '11',
          title: 'New feature request',
          description: 'Implement user-requested feature from feedback',
          column: 'todo',
          tags: ['feature', 'frontend'],
          assignee: 'SJ',
          comments: 0,
          dueDate: 'Nov 10'
        }
      ],
    showSearch: false,
    showFilter: false
  },
  parameters: {
    docs: {
      description: {
        story: 'Focused view showing only tasks in the To Do column'
      }
    }
  }
}

// Story: With WIP limit exceeded
export const WIPLimitExceeded: Story = {
  args: {
    initialTasks: [
      { ...sampleTasks[0], column: 'in-progress' },
      { ...sampleTasks[1], column: 'in-progress' },
      { ...sampleTasks[2], column: 'in-progress' },
      { ...sampleTasks[3], column: 'in-progress' },
      { ...sampleTasks[4], column: 'in-progress' },
      {
        id: '12',
        title: 'Another task',
        description: 'This exceeds our WIP limit',
        column: 'in-progress',
        tags: ['urgent'],
        assignee: 'SJ',
        comments: 0,
        dueDate: 'Today'
      }
    ],
    initialColumns: [
      { id: 'todo', title: 'To Do', maxTasks: 0, bgColor: 'bg-gray-50' },
      { id: 'in-progress', title: 'In Progress', maxTasks: 5, bgColor: 'bg-blue-50' },
      { id: 'review', title: 'Review', maxTasks: 0, bgColor: 'bg-yellow-50' },
      { id: 'done', title: 'Done', maxTasks: 0, bgColor: 'bg-green-50' }
    ],
    showSearch: true,
    showFilter: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates WIP (Work In Progress) limit warning when "In Progress" column exceeds its maximum task count'
      }
    }
  }
}

// Story: Interactive playground - use Storybook controls
export const Interactive: Story = {
  args: {
    initialTasks: sampleTasks,
    showSearch: true,
    showFilter: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive story - use the Controls panel below to modify props and see changes in real-time. Try toggling showSearch, showFilter, or modifying tasks.'
      }
    }
  }
}

// Story: Accessibility showcase
export const AccessibilityFeatures: Story = {
  args: {
    initialTasks: sampleTasks,
    showSearch: true,
    showFilter: true
  },
  parameters: {
    docs: {
      description: {
        story: `Accessibility features included:
        - ARIA labels on all interactive elements
        - Keyboard navigation support (Tab to navigate, Enter/Space to interact)
        - Screen reader announcements for task counts and moves
        - High contrast color scheme
        - Focus indicators on all focusable elements
        - Semantic HTML (main, regions, lists)`
      }
    },
    a11y: {
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true
          }
        ]
      }
    }
  }
}

// Story: Mobile viewport
export const Mobile: Story = {
  args: {
    initialTasks: sampleTasks,
    showSearch: true,
    showFilter: true
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile1'
    },
    docs: {
      description: {
        story: 'Mobile viewport showing responsive 1-column layout'
      }
    }
  }
}

// Story: Tablet viewport
export const Tablet: Story = {
  args: {
    initialTasks: sampleTasks,
    showSearch: true,
    showFilter: true
  },
  parameters: {
    viewport: {
      defaultViewport: 'tablet'
    },
    docs: {
      description: {
        story: 'Tablet viewport showing 2-column responsive layout'
      }
    }
  }
}

// Story: Edit and Delete functionality
export const EditAndDelete: Story = {
  args: {
    initialTasks: sampleTasks.slice(0, 4),
    showSearch: true,
    showFilter: true
  },
  parameters: {
    docs: {
      description: {
        story: `Demonstrates the edit and delete functionality:
        
        **Edit a task:**
        - Click the pencil icon on any task card
        - Modify title, description, tags, assignee, or due date
        - Click "Save" to apply changes or "Cancel" to discard
        - Task cannot be dragged while in edit mode
        
        **Delete a task:**
        - Click the trash icon on any task card
        - Confirm deletion in the dialog
        - Task is immediately removed from the board
        
        **Add a task:**
        - Click the "+ Add task" button at the bottom of any column
        - A new task is created with default values
        - Click the edit button to customize it`
      }
    }
  }
}
