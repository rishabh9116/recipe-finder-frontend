# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

#  Recipe Finder Frontend

A modern **single-page React application (SPA)** to search and view recipes by cuisine or name.  
It demonstrates **clean architecture**, **responsive design**, **lazy loading**, and **unit testing with coverage** using **Vitest + React Testing Library**.

---

##  Features

 **Single Page Application** using React Router  
 **Debounced Search** for optimized API requests  
 **Lazy-loaded Routes** for faster initial load  
 **Responsive UI** with Tailwind CSS  
 **Clean Code Practices**
  - Atomic design principles
  - Centralized configuration
  - Exception handling
  - Modular, reusable components  
 **Comprehensive Unit Tests** with coverage reporting  
 **Environment-based Configuration** via `.env`  

---

##  Project Structure

src/
├── App.jsx
├── main.jsx
├── config/
│ └── index.js # Centralized config and environment variables
├── components/
│ ├── atoms/
│ │ └── Input.jsx # (Example of atomic structure)
│ ├── molecules/
│ │ └── SearchBar.jsx
│ ├── organisms/
│ │ └── Header.jsx
├── pages/
│ ├── Home.jsx
│ └── RecipeDetails.jsx
├── tests/ # Unit tests
│ ├── Home.test.jsx
│ ├── SearchBar.test.jsx
│ ├── RecipeDetails.test.jsx
│ └── App.test.jsx
└── assets/