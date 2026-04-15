# TaskFlow - Project Management App

A modern React application for managing projects and tasks with authentication, dashboard, and project details pages.

## Features
- User authentication (Login)
- Protected routes
- Dashboard view
- Project creation and details
- Responsive design with CSS modules
- API integration with json-server (local development)

## Tech Stack
- React + TypeScript
- Vite
- React Router
- Axios for API calls
- Context API for state management
- CSS Modules for styling
- json-server for mock API

## Local Development
1. Install dependencies: `npm install`
2. Start json-server: `npx json-server --watch db.json --port 4000`
3. Start dev server: `npm run dev`

## Project Structure
```
src/
├── components/     # Reusable UI components
├── pages/          # Page components
├── api/            # API configuration
├── features/       # Feature-specific code
└── App.tsx         # Main app component
```

## API Endpoints (json-server)
- `GET/POST/PUT/DELETE /projects`
- `GET/POST/PUT/DELETE /tasks`

Built during React development training with multiple UI library experiments (MUI, Bootstrap).
