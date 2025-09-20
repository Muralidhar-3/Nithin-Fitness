# Copilot Instructions for Fitness Mock 1

## Project Overview
This is a Vite-powered React + TypeScript single-page application for a fitness-related website. The architecture is component-driven, with all source code in the `src/` directory. Tailwind CSS is used for styling, and Supabase is integrated for backend services.

## Key Files & Structure
- `src/App.tsx`: Main application component. Contains custom hooks for scroll and intersection animations, and imports icons from `lucide-react`.
- `src/main.tsx`: Entry point. Renders `App` into the DOM using React 18's root API.
- `src/index.css`: Tailwind CSS and custom styles.
- `vite.config.ts`: Vite configuration for development and build.
- `package.json`: Scripts, dependencies, and devDependencies.

## Build & Development
- **Start dev server:** `npm run dev` (or `yarn dev`)
- **Build for production:** `npm run build`
- **Preview production build:** `npm run preview`
- **Lint code:** `npm run lint`

## Styling
- Tailwind CSS is configured via `tailwind.config.js` and `postcss.config.js`.
- Use utility classes in JSX for styling. Avoid custom CSS unless necessary.

## Patterns & Conventions
- **Hooks:** Custom hooks (e.g., `useScrollAnimation`, `useIntersectionObserver`) are used for UI effects and animation logic.
- **Icons:** Use `lucide-react` for all icons. Import only needed icons for tree-shaking.
- **Component Structure:** Keep components in `src/`. Follow React functional component patterns.
- **TypeScript:** Use strict typing. Prefer interfaces/types for props and state.
- **No explicit routing:** The current structure is single-page; add routing via React Router if needed.

## External Integrations
- **Supabase:** Use `@supabase/supabase-js` for backend/database operations. Connection details should be managed securely (not found in current context).

## Debugging & Testing
- No test framework is present. Add Jest or Vitest if tests are required.
- Use browser dev tools and React DevTools for debugging.

## Additional Notes
- No README or agent-specific rules found; this file serves as the primary guide for AI agents.
- All commands are run from the workspace root (`e:/Custom Websites/Nithin fitness/Fitness mock 1`).
- For new features, follow the patterns in `App.tsx` and keep logic modular.

---
_If any section is unclear or missing, please provide feedback to improve these instructions._
