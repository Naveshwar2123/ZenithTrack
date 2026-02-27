# ⚡ ZenithTrack

> **Transform Tasks into Growth. Track Your Journey to Peak Performance.**

ZenithTrack is a full-stack productivity and performance tracking web application. It combines task management, habit consistency tracking, focus timers, calendar scheduling, workspace collaboration, and analytics — all wrapped in a quest/gaming-inspired UI.

---

## 📁 Project Structure

```
ZenithTrack/
├── client/                  # Next.js 14 frontend (App Router)
│   └── src/
│       ├── app/             # Page routes
│       │   ├── dashboard/   # Main dashboard
│       │   ├── tasks/       # Task manager
│       │   ├── analytics/   # Analytics & charts
│       │   ├── calendar/    # Calendar scheduling
│       │   ├── consistency/ # Consistency matrix
│       │   ├── timer/       # Focus/Pomodoro timer
│       │   ├── workspaces/  # Collaborative workspaces
│       │   ├── settings/    # User preferences
│       │   ├── team/        # Meet the developers
│       │   ├── login/       # Auth - Login
│       │   └── register/    # Auth - Register
│       ├── components/      # Shared UI components
│       │   ├── AppLayout.js
│       │   ├── Header.js
│       │   ├── Sidebar.js
│       │   ├── SettingsPanel.js
│       │   ├── ConsistencyChart.js
│       │   ├── ConsistencyMatrix.js
│       │   └── ConsistencyStats.js
│       ├── context/
│       │   ├── ThemeContext.js   # Dark/Light/System theme
│       │   └── AuthContext.js    # JWT auth state
│       └── lib/
│           └── api.js            # Axios API client
├── server/                  # Express.js REST API backend
│   ├── server.js            # Entry point
│   ├── config/
│   │   └── db.js            # MongoDB connection
│   ├── middleware/
│   │   ├── auth.js          # JWT protect middleware
│   │   └── rbac.js          # Role-based access control
│   ├── models/              # Mongoose schemas
│   │   ├── User.js
│   │   ├── Task.js
│   │   ├── Schedule.js
│   │   ├── Workspace.js
│   │   ├── Resource.js
│   │   ├── Consistency.js
│   │   ├── StudySession.js
│   │   └── Progress.js
│   ├── routes/              # API route handlers
│   │   ├── auth.js
│   │   ├── tasks.js
│   │   ├── schedule.js
│   │   ├── analytics.js
│   │   ├── consistency.js
│   │   ├── workspaces.js
│   │   └── studySessions.js
│   ├── seed.js              # Database seed script
│   └── .env                 # Environment variables
├── package.json             # Root scripts (concurrently)
└── README.md
```

---

## 🛠️ Tech Stack

| Layer        | Technology                                      |
|--------------|-------------------------------------------------|
| **Frontend** | Next.js 14 (App Router), React, Vanilla CSS     |
| **Backend**  | Node.js, Express.js                             |
| **Database** | MongoDB + Mongoose                              |
| **Auth**     | JWT (jsonwebtoken) + bcryptjs                   |
| **Other**    | express-rate-limit, CORS, dotenv, concurrently  |

---

## ⚙️ Environment Setup

Create `server/.env` with the following variables:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/zenithtrack

# JWT
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d

# OpenAI (if used)
OPENAI_API_KEY=your_openai_key_here
```

---

## 🚀 Running the App

### Install Dependencies
```bash
npm run install:all
```

### Run Both Servers (Recommended)
```bash
npm run dev
```

### Run Individually
```bash
npm run dev:server   # Backend  → http://localhost:5000
npm run dev:client   # Frontend → http://localhost:3000
```

### Seed the Database
```bash
cd server && npm run seed
```

---

## 🌐 Frontend Pages

| Route            | Description                                                  |
|------------------|--------------------------------------------------------------|
| `/`              | Landing / redirect to dashboard                              |
| `/login`         | User login with JWT auth                                     |
| `/register`      | New user registration (Student / Athlete / Developer)        |
| `/dashboard`     | Overview: stats, recent tasks, quick actions                 |
| `/tasks`         | Full task manager with filters and subtasks                  |
| `/analytics`     | KPIs, category/priority breakdowns, weekly trend charts      |
| `/calendar`      | Calendar view of scheduled time blocks                       |
| `/consistency`   | Heatmap matrix of daily category consistency                 |
| `/timer`         | Pomodoro/focus timer with session history                    |
| `/workspaces`    | Collaborative workspaces with member roles and resources     |
| `/settings`      | Theme, notification, and focus duration preferences          |
| `/team`          | Meet the developers page                                     |

---

## 🔌 API Endpoints

> **Base URL:** `http://localhost:5000/api`
>
> All protected routes require the header: `Authorization: Bearer <token>`

---

### 🔐 Auth — `/api/auth`

| Method | Endpoint            | Auth | Description                        |
|--------|---------------------|------|------------------------------------|
| POST   | `/register`         | ❌   | Register a new user                |
| POST   | `/login`            | ❌   | Login & receive JWT token          |
| GET    | `/me`               | ✅   | Get current authenticated user     |

**Register body:**
```json
{ "name": "Rishabh", "email": "r@example.com", "password": "pass123", "type": "Student" }
```

**User types:** `Student` · `Athlete` · `Developer`

---

### ✅ Tasks — `/api/tasks`

All routes require authentication.

| Method | Endpoint      | Description                                      |
|--------|---------------|--------------------------------------------------|
| GET    | `/`           | List tasks (filter: `status`, `category`, `priority`, `search`) |
| POST   | `/`           | Create a new task                                |
| GET    | `/:id`        | Get a single task                                |
| PUT    | `/:id`        | Update a task (auto-sets `completedAt` on complete) |
| DELETE | `/:id`        | Delete a task                                    |

**Task fields:**

| Field         | Type     | Values / Notes                                   |
|---------------|----------|--------------------------------------------------|
| `title`       | String   | Required, max 200 chars                          |
| `description` | String   | Max 1000 chars                                   |
| `status`      | Enum     | `Pending` · `In Progress` · `Complete`           |
| `category`    | Enum     | `one-off` · `habit` · `milestone`                |
| `priority`    | Enum     | `low` · `medium` · `high` · `critical`           |
| `duration`    | Number   | Minutes (default: 30)                            |
| `dueDate`     | Date     |                                                  |
| `tags`        | String[] |                                                  |
| `subtasks`    | Array    | `{ title, completed }`                           |

---

### 📅 Schedule — `/api/schedule`

| Method | Endpoint    | Description                                |
|--------|-------------|--------------------------------------------|
| GET    | `/`         | Get schedule blocks (optional `start`/`end` date range) |
| POST   | `/block`    | Create a new time block                    |
| PUT    | `/:id`      | Update a schedule block                    |
| DELETE | `/:id`      | Delete a schedule block                    |

**Schedule fields:** `title`, `startTime`, `endTime`, `taskId` (ref), `isRecurring`, `recurrenceRule`, `color`, `description`

---

### 📊 Analytics — `/api/analytics`

| Method | Endpoint     | Description                                          |
|--------|--------------|------------------------------------------------------|
| GET    | `/progress`  | Progress records (`period=weekly\|monthly`)          |
| GET    | `/kpis`      | Completion rates, category & priority breakdowns     |
| GET    | `/trends`    | Weekly completion trend for last 8 weeks             |

**KPI response includes:** `totalTasks`, `completedTasks`, `completionRate`, `weeklyRate`, `categoryBreakdown`, `priorityBreakdown`

---

### 📈 Consistency — `/api/consistency`

| Method | Endpoint | Description                                              |
|--------|----------|----------------------------------------------------------|
| GET    | `/`      | Get last 30 days of consistency logs                     |
| POST   | `/`      | Upsert consistency log for a specific date               |

**Consistency categories:** `Development` · `Career` · `AI_ML` · `Mindset` · `DSA`

**Metric values:** `Complete` · `Partial` · `Missed` · `No Tasks`

---

### ⏱️ Study Sessions — `/api/study-sessions`

| Method | Endpoint | Description                            |
|--------|----------|----------------------------------------|
| GET    | `/`      | Get last 200 sessions                  |
| POST   | `/`      | Save a completed focus session         |

**Session fields:** `label`, `duration` (seconds), `date` (YYYY-MM-DD)

---

### 🗂️ Workspaces — `/api/workspaces`

Workspaces support RBAC with three roles: **admin**, **editor**, **viewer**.

| Method | Endpoint                  | Role Required     | Description                   |
|--------|---------------------------|-------------------|-------------------------------|
| POST   | `/`                       | Authenticated     | Create a workspace            |
| GET    | `/`                       | Authenticated     | List workspaces (owner/member)|
| GET    | `/:id`                    | viewer+           | Get workspace + resources     |
| POST   | `/:id/resources`          | editor+           | Add a resource (rate limited) |
| PUT    | `/:id/members`            | admin             | Add a member with role        |

**Resource rate limit:** 50 requests per 15 minutes per IP.

---

## 🗄️ Data Models

### User
```
name         String (required)
email        String (unique, required)
password     String (hashed, bcrypt salt 12)
type         Enum: Student | Athlete | Developer
preferences  { theme, notifications, focusDuration }
avatar       String
```

### Task
```
userId       ObjectId → User
title        String
description  String
status       Enum: Pending | In Progress | Complete
category     Enum: one-off | habit | milestone
priority     Enum: low | medium | high | critical
duration     Number (minutes)
dueDate      Date
tags         [String]
subtasks     [{ title, completed }]
completedAt  Date (auto-set on completion)
```

### Schedule
```
userId         ObjectId → User
taskId         ObjectId → Task (optional)
title          String
startTime      Date
endTime        Date
isRecurring    Boolean
recurrenceRule String
color          String (hex)
description    String
```

### Workspace
```
name        String
description String
owner       ObjectId → User
members     [{ user: ObjectId, role: admin|editor|viewer, joinedAt }]
```

### Consistency
```
user     ObjectId → User
date     String (YYYY-MM-DD)
metrics  { Development, Career, AI_ML, Mindset, DSA }
         Each: Complete | Partial | Missed | No Tasks
```
> One document per user per day (compound unique index).

### StudySession
```
user      ObjectId → User
label     String
date      String (YYYY-MM-DD)
duration  Number (seconds)
```

---

## 🔒 Authentication Flow

1. User registers or logs in → server validates credentials → returns **JWT token** (7-day expiry)
2. Client stores token in `localStorage`
3. All protected API requests include `Authorization: Bearer <token>` header
4. `protect` middleware on the server verifies the JWT and attaches `req.user`
5. Workspace routes additionally run `checkRole()` for RBAC enforcement

---

## 🎨 Frontend Architecture

- **App Router** (Next.js 14) — all pages are server/client components under `src/app/`
- **`AppLayout`** — wraps all authenticated pages with `Sidebar` + `Header`
- **`ThemeContext`** — manages `dark` / `light` / `system` theme, persisted to `localStorage`
- **`AuthContext`** — manages the logged-in user state and JWT token
- **`lib/api.js`** — Axios instance pre-configured with base URL and auth header injection
- **`globals.css`** — single CSS file using CSS custom properties for the full design system (dark/light tokens, animations, layout)

---

## 🧩 Key Features

| Feature               | Details                                                                 |
|-----------------------|-------------------------------------------------------------------------|
| **Task Management**   | Create, filter, update, delete tasks with subtasks and priority levels  |
| **Quest Categories**  | Tasks grouped as one-off, habit, or milestone                           |
| **Analytics**         | KPIs, category/priority pie charts, 8-week trend graph                  |
| **Consistency Matrix**| Daily heatmap across 5 skill categories for habit tracking              |
| **Focus Timer**       | Pomodoro-style timer; sessions saved automatically to the database      |
| **Calendar**          | Visual scheduling of time blocks, optionally linked to tasks            |
| **Workspaces**        | Shared spaces with role-based access and resource management            |
| **Dark/Light Theme**  | Full dark, light, and system-aware theme with smooth transitions        |
| **Search**            | Live search overlay across all tasks                                    |
| **Notifications**     | Dynamic notification dropdown from task data                            |
| **User Types**        | Student / Athlete / Developer profiles with tailored KPIs               |

---

## 👥 Team

| Name              | Role                  |
|-------------------|-----------------------|
| Rishabh Malviya   | Full-Stack Developer  |
| Snehal Kushwaha   | Full-Stack Developer  |

---

## 📝 Scripts Reference

| Command                 | Description                              |
|-------------------------|------------------------------------------|
| `npm run dev`           | Run both client + server (concurrently)  |
| `npm run dev:server`    | Run server only (hot-reload with `--watch`) |
| `npm run dev:client`    | Run Next.js client only                  |
| `npm run install:all`   | Install all dependencies (server + client)|
| `cd server && npm run seed` | Seed the MongoDB database           |

---

## 🏥 Health Check

```
GET http://localhost:5000/api/health
→ { "status": "ok", "timestamp": "..." }
```
