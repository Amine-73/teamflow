# TeamFlow — Task Management Application

A full-stack task management application built with the MERN stack. TeamFlow allows users to manage their tasks, track progress, set priorities, and organize their work through a personalized dashboard.

## 🌐 Live Demo

**[View TeamFlow Live](https://teamflow-flame-tau.vercel.app)**

## Screenshots

### Dashboard
![TeamFlow Dashboard](./screenshots/dashboard.png)

### My Tasks
![My Tasks](./screenshots/tasks.png)

### Create Task
![Create Task](./screenshots/create-task.png)

### Authentication
![Authentication](./screenshots/authentication.png)

## Features

- **Authentication:** User registration and login with JWT authentication.
- **Protected Routes:** Secure access to authenticated pages.
- **Task Management:** Create, view, update, and delete tasks.
- **Task Priorities:** Organize tasks by low, medium, and high priority.
- **Task Status:** Track tasks as to-do, in-progress, or done.
- **Due Dates:** Set deadlines and identify overdue tasks.
- **Dashboard:** View task statistics and completion progress.
- **Search and Filtering:** Find tasks by title, status, and priority.
- **User Isolation:** Each user can access only their own tasks.

## Technologies Used

### Frontend
- React
- React Router
- Vite
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

### Security
- Helmet
- CORS
- Express Rate Limit
- Password Hashing

## Project Structure

```text
teamflow/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
├── screenshots/
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Amine-73/teamflow.git
cd teamflow
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current authenticated user |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve user's tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Retrieve a task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Task endpoints require authentication.

## Environment Variables

Never commit your `.env` files or expose your database credentials and JWT secret.

Refer to the `.env.example` files for the required configuration.

## Future Improvements

- Deploy the application online.
- Add additional task management features.
- Improve the user experience and interface.

## Author

**Amine Channa**

- Portfolio: [aminechanna.com](https://aminechanna.com)
- GitHub: [Amine-73](https://github.com/Amine-73)