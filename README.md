# Task / Todo Manager

A full-stack Task / Todo Manager application with a modern, animated UI and a simple, robust backend.

## Overview

This project is a small but complete full-stack application for managing tasks / todos. It includes:

- **Backend**: Node.js + Express + SQLite with RESTful APIs and seed data.
- **Frontend**: React (Vite) with a professional animated UI.
- **Database**: SQLite with automatic initialization and seed tasks.

The app lets you:

- **View** all tasks with creation timestamps.
- **Create** new tasks.
- **Mark** tasks as completed.
- See tasks ordered with **incomplete first**, then completed ones.

## Features

- **Full REST API** with JSON responses.
- **SQLite persistence** with auto-created `tasks` table.
- **Seed data** for quick demos.
- **React hooks-based UI** (functional components only).
- **Modern gradient theme** (dark blue → indigo → purple).
- **Smooth animations**:
  - Card fade-in + hover scale.
  - Button hover and click (scale) animations.
  - Input focus glow + floating label.
- **Responsive layout** with card/grid-style task display.

## Tech Stack

- **Backend**:
  - Node.js
  - Express
  - SQLite (`sqlite3`)
  - CORS

- **Frontend**:
  - React 18
  - Vite
  - Vanilla CSS (custom gradient + animations)

## Folder Structure

```txt
ProjectRoot/
├─ backend/
│  ├─ server.js
│  ├─ db.js
│  ├─ tasksController.js
│  ├─ tasksRoutes.js
│  ├─ seed.js
│  └─ package.json
│
├─ frontend/
│  ├─ index.html
│  ├─ package.json
│  ├─ vite.config.js
│  └─ src/
│     ├─ main.jsx
│     ├─ App.jsx
│     ├─ pages/
│     │  └─ TasksPage.jsx
│     ├─ components/
│     │  ├─ AddTaskForm.jsx
│     │  └─ TaskItem.jsx
│     ├─ api/
│     │  └─ api.js
│     └─ styles/
│        └─ tasks.css
│
└─ README.md
```

## Backend

### Setup

1. Open a terminal in the `backend` folder:

   ```bash
   cd backend
   npm install
   ```

2. Start the server:

   ```bash
   npm start
   ```

   The backend will run on **http://localhost:4000**.

### Database Initialization & Seeding

- The SQLite database is stored in `backend/tasks.db`.
- On server start, the `tasks` table is created if it doesn&apos;t exist.
- The seed script (`seed.js`) runs automatically via `require('./seed')` from `server.js`.
- If the table is empty, it seeds the following tasks:
  - `Learn React Basics`
  - `Complete Backend API`
  - `Study SQLite`
  - `Build Todo UI`
  - `Push code to GitHub`

### API Endpoints

Base URL: `http://localhost:4000`

#### 1. `GET /tasks`

**Description:** Fetch all tasks.

**Response 200 (JSON array):**

```json
[
  {
    "id": 1,
    "title": "Learn React Basics",
    "completed": false,
    "createdAt": "2025-01-01T12:00:00.000Z"
  }
]
```

Tasks are ordered by **incomplete first**, then by `createdAt` (most recent first).

#### 2. `POST /tasks`

**Description:** Create a new task.

**Request Body (JSON):**

```json
{
  "title": "Buy groceries"
}
```

**Response 201 (JSON):**

```json
{
  "id": 6,
  "title": "Buy groceries",
  "completed": false,
  "createdAt": "2025-01-01T13:00:00.000Z"
}
```

**Validation:**

- `title` is required and must be a non-empty string.

#### 3. `POST /tasks/:taskId/complete`

**Description:** Mark a task as completed.

**URL Params:**

- `taskId` – integer ID of the task.

**Response 200 (JSON):**

```json
{
  "id": 1,
  "title": "Learn React Basics",
  "completed": true,
  "createdAt": "2025-01-01T12:00:00.000Z"
}
```

**Errors:**

- `404` if the task is not found.
- `500` for internal errors.

## Frontend

### Setup

1. Open another terminal in the `frontend` folder:

   ```bash
   cd frontend
   npm install
   ```

2. Start the Vite dev server:

   ```bash
   npm run dev
   ```

3. Open the URL printed in the terminal (by default `http://localhost:5173`).

> **Important:** Ensure the backend is running on `http://localhost:4000` so the frontend can call the API.

### Frontend Structure & Flow

- `src/main.jsx`
  - React entry point that renders `App` and imports global styles.

- `src/App.jsx`
  - Simple wrapper that renders `TasksPage`.

- `src/pages/TasksPage.jsx`
  - Main screen: fetches tasks on mount, provides handlers for adding and completing tasks.
  - Uses `fetchTasks`, `createTask`, and `completeTask` from `src/api/api.js`.
  - Maintains local state: `tasks`, `loading`, and `error`.
  - Sorts tasks to show incomplete first.

- `src/components/AddTaskForm.jsx`
  - Input + button form for adding a new task.
  - Animated input with floating label and glow on focus.
  - Submit button with hover and click animations.

- `src/components/TaskItem.jsx`
  - Individual task card with fade-in and hover scale.
  - Shows title and creation timestamp.
  - `Complete` button updates task via callback and visually changes style.
  - Completed tasks use green/faded styling and disabled button.

- `src/api/api.js`
  - Small API client using `fetch`:
    - `fetchTasks()` → `GET /tasks`
    - `createTask(title)` → `POST /tasks`
    - `completeTask(id)` → `POST /tasks/:id/complete`

- `src/styles/tasks.css`
  - Global gradient background (dark blue → indigo → purple).
  - Card styling with rounded corners and soft shadows.
  - **Animations:**
    - `.fade-in` with `@keyframes fadeInUp` (0.4s ease forwards).
    - Card hover: `scale(1.02)` + stronger shadow.
    - Button active state: `transform: scale(0.95)`.
  - Input focus glow + floating label animation.
  - Responsive grid layout for tasks.

## How to Run the Full Stack

1. **Start the backend** (port 4000):

   ```bash
   cd backend
   npm install
   npm start
   ```

2. **Start the frontend** (port 5173):

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. Open the frontend URL (e.g. `http://localhost:5173`) in your browser.

4. You should see:

- A gradient background.
- A header with project title and subtitle.
- A card with the **Add Task** form.
- A list of seeded tasks in animated cards.

## Screenshots

_Add screenshots of the app here once running (e.g., main task list view, mobile view)._ 

## Notes

- CORS is enabled in the backend to allow the Vite dev server to talk to the API.
- The SQLite database (`tasks.db`) will be created automatically in the `backend` folder.
- You can safely delete `tasks.db` to reset the database; it and the seed data will be recreated on next server start.
