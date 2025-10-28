# Kanban Board Component# React + TypeScript + Vite



A drag-and-drop Kanban board built with React, TypeScript, and Tailwind CSS. This was created as part of a frontend developer assignment.This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.



## 🚀 Live StorybookCurrently, two official plugins are available:



[Storybook will be deployed here - working on it]- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh

- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## 📦 Installation

## React Compiler

```bash

npm installThe React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

npm run storybook

```## Expanding the ESLint configuration



The Storybook should open at `http://localhost:6006`If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:



## 🏗️ Architecture```js

export default defineConfig([

I organized the code following the assignment requirements:  globalIgnores(['dist']),

  {

- **Components**: Reusable UI components (Button, Modal, Avatar)    files: ['**/*.{ts,tsx}'],

- **KanbanBoard**: Main board component with drag-and-drop    extends: [

- **Utils**: Helper functions for dates, priorities, etc.      // Other configs...

- **Types**: TypeScript interfaces for type safety

      // Remove tseslint.configs.recommended and replace with this

The board uses local state management (useState) for simplicity, but could easily be connected to Redux or Zustand in a real app.      tseslint.configs.recommendedTypeChecked,

      // Alternatively, use this for stricter rules

## ✨ Features      tseslint.configs.strictTypeChecked,

      // Optionally, add this for stylistic rules

- [x] Drag-and-drop tasks between columns      tseslint.configs.stylisticTypeChecked,

- [x] Task creation and editing modal

- [x] Priority indicators (low, medium, high, urgent)      // Other configs...

- [x] Assignee avatars    ],

- [x] Due date tracking (shows overdue in red)    languageOptions: {

- [x] Tags/labels on cards      parserOptions: {

- [x] WIP limits per column        project: ['./tsconfig.node.json', './tsconfig.app.json'],

- [x] Empty state handling        tsconfigRootDir: import.meta.dirname,

- [x] Responsive design (mobile, tablet, desktop)      },

- [x] Keyboard accessibility (Enter to open tasks)      // other options...

- [x] ARIA labels for screen readers    },

  },

## 📖 Storybook Stories])

```

I've created multiple stories to showcase different scenarios:

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

1. **Default** - Standard board with sample tasks

2. **Empty State** - Board with no tasks```js

3. **Large Dataset** - Board with 35+ tasks to test performance// eslint.config.js

4. **Mobile View** - Responsive layout on mobile viewportimport reactX from 'eslint-plugin-react-x'

import reactDom from 'eslint-plugin-react-dom'

## 🛠️ Technologies

export default defineConfig([

- **React 18** - Component framework  globalIgnores(['dist']),

- **TypeScript** - Type safety (strict mode enabled)  {

- **Tailwind CSS** - Utility-first styling    files: ['**/*.{ts,tsx}'],

- **Storybook** - Component documentation    extends: [

- **Vite** - Build tool      // Other configs...

      // Enable lint rules for React

## 🎨 Design      reactX.configs['recommended-typescript'],

      // Enable lint rules for React DOM

I followed the assignment's design tokens:      reactDom.configs.recommended,

- Custom color palette (primary, neutral, success, warning, error)    ],

- Consistent spacing and typography    languageOptions: {

- Smooth animations and transitions      parserOptions: {

- Accessibility-first approach        project: ['./tsconfig.node.json', './tsconfig.app.json'],

        tsconfigRootDir: import.meta.dirname,

## 📝 Notes      },

      // other options...

This is a learning project, so there might be some rough edges. I tried to implement:    },

- Clean component structure  },

- Proper TypeScript types (strict mode enabled)])

- Accessible interactions```

- Responsive design

Some things I'd improve with more time:
- Better drag-and-drop visual feedback
- Virtualization for really large lists (50+ tasks per column)
- Search/filter functionality
- More comprehensive keyboard navigation
- Automated tests

## 📬 Contact

[Your Name]
[Your Email]

---

Built with ❤️ for the frontend developer assignment
