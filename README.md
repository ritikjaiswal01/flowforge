# FlowForge - Smart Work Intelligence Dashboard

Built by **Ritik Jaiswal**.

FlowForge is a full-stack productivity intelligence platform for teams. It goes beyond basic task CRUD with smart priority assignment, productivity scoring, overdue risk highlighting, filters, protected routes, and a polished Kanban workflow.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, Axios, React Router, Context API
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt
- Deployment: Railway for API, Vercel or Netlify for frontend

## Features

- JWT signup and login with hashed passwords
- Role-based project creation for Admin users
- Protected dashboard and board routes
- Project and task REST APIs
- Kanban board with Todo, In Progress, and Done lanes
- Native drag-and-drop status updates
- Smart Priority Engine:
  - Due in less than 2 days: High
  - Due in 3 to 5 days: Medium
  - Later: Low
- Productivity Score:
  - `(on-time completed tasks / total tasks) * 100`
- Overdue Heatmap with red task highlighting and badges
- Filters by status, priority, and assigned user
- Loading states, empty states, responsive layout, and smooth transitions

## Project Approach

I designed FlowForge as a hiring-assignment project with a clean separation between frontend and backend responsibilities. The backend handles authentication, validation, role checks, and smart task priority logic. The frontend focuses on a fast dashboard experience with reusable components, Context API state, filters, and a Kanban board.

## Local Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

The API runs at `http://localhost:5000`.

Important: MongoDB must be running before starting the backend.

For local MongoDB, use:

```env
MONGO_URI=mongodb://127.0.0.1:27017/flowforge
```

For submission/deployment, use MongoDB Atlas:

```env
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/flowforge
```

Do not keep `127.0.0.1` in deployed backend environment variables because reviewers cannot access your local machine database.

Seed credentials:

- Admin: `admin@flowforge.dev` / `password123`
- Member: `member@flowforge.dev` / `password123`

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The app runs at `http://localhost:5173`.

## API Routes

Auth:

- `POST /api/auth/signup/send-otp`
- `POST /api/auth/signup/verify`
- `POST /api/auth/login`
- `GET /api/auth/me`

## Email OTP Setup

Signup uses email OTP verification. For local development, if SMTP is not configured, the backend prints and returns the OTP so the flow can still be tested.

To send real emails, add SMTP values in `backend/.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-google-app-password
SMTP_FROM=your-email@gmail.com
```

For Gmail, use a Google App Password instead of your normal Gmail password.

Projects:

- `POST /api/projects` Admin only
- `GET /api/projects`
- `PUT /api/projects/:id` Admin only
- `DELETE /api/projects/:id` Admin only

Tasks:

- `POST /api/tasks`
- `GET /api/tasks?status=&priority=&assignedTo=&projectId=`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Deployment

Submission links:

- Live Frontend: add Vercel URL after deployment
- Backend API: add Railway URL after deployment
- GitHub: https://github.com/ritikjaiswal01/flowforge

### Railway Backend

1. Create a Railway project.
2. Add a MongoDB database or use MongoDB Atlas.
3. Set environment variables:
   - `MONGO_URI` with a MongoDB Atlas connection string, not `127.0.0.1`
   - `JWT_SECRET`
   - `CLIENT_URL`
   - `PORT`
4. Deploy the `backend` folder.

### Vercel or Netlify Frontend

1. Set the frontend root to `frontend`.
2. Set `VITE_API_URL` to your Railway API URL plus `/api`.
3. Deploy with build command `npm run build` and output directory `dist`.

## Demo Video Script

“This is FlowForge, a smart productivity dashboard for teams. It is not just a task manager; it turns work into intelligence.”

1. Show signup/login and explain protected JWT access.
2. Open the dashboard and show total tasks, completed tasks, overdue tasks, the progress chart, and the productivity score.
3. Open the board and show Todo, In Progress, and Done lanes.
4. Create a task with a due date within two days and show that FlowForge automatically marks it High priority.
5. Create or view a past-due task and show the red overdue badge and heatmap section.
6. Use filters to narrow tasks by status, priority, and assignee.
7. Drag a task between lanes and show the status update immediately reflected in the dashboard.

## Submission Checklist

- Live URL: add after Vercel or Netlify deployment
- GitHub repo: add after pushing the project
- README: included
- Demo video: follow the script above
