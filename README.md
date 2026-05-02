# Team Task Manager 🚀

A full-stack web application for managing projects and tasks with role-based access control (Admin/Member).

## Live Demo
- Frontend: [Deploy URL here]
- Backend: [Deploy URL here]

## Features
- **Authentication** - Signup/Login with JWT
- **Projects** - Create, manage, and delete projects
- **Team Management** - Add/remove members with Admin or Member roles
- **Tasks** - Full CRUD with status tracking, priority levels, due dates
- **Role-based Access** - Admins create/assign tasks; Members update their own task status
- **Dashboard** - Overview of all assigned tasks and status stats
- **Kanban Board** - Visual task management by status columns
- **Overdue Detection** - Highlights overdue tasks

## Tech Stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Express Validator
- bcryptjs

### Frontend
- React 18
- React Router v6
- Axios
- CSS Variables / Custom Design System

## Local Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## API Endpoints

### Auth
- `POST /api/auth/signup` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - List user's projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project
- `PUT /api/projects/:id` - Update project (Admin)
- `DELETE /api/projects/:id` - Delete project (Admin)
- `POST /api/projects/:id/members` - Add member (Admin)
- `DELETE /api/projects/:id/members/:userId` - Remove member (Admin)
- `PUT /api/projects/:id/members/:userId/role` - Update role (Admin)

### Tasks
- `GET /api/tasks?project=:id` - Get project tasks
- `GET /api/tasks/my` - Get my tasks
- `GET /api/tasks/dashboard` - Dashboard stats
- `POST /api/tasks` - Create task (Admin)
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task (Admin)

## Deployment (Railway)

### Backend
1. Create a new Railway project
2. Add a MongoDB plugin or connect MongoDB Atlas
3. Set environment variables from `.env.example`
4. Deploy from GitHub

### Frontend
1. Set `REACT_APP_API_URL=https://your-backend.railway.app/api` in Railway
2. Deploy from GitHub

## Role-Based Access

| Action | Admin | Member |
|--------|-------|--------|
| Create tasks | ✅ | ❌ |
| Assign tasks | ✅ | ❌ |
| Update all task fields | ✅ | ❌ |
| Update own task status | ✅ | ✅ |
| Delete tasks | ✅ | ❌ |
| Add/remove members | ✅ | ❌ |
| Delete project | ✅ | ❌ |
