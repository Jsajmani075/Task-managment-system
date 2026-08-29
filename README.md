# Task Management System

A full-stack task management application where authenticated users can create, manage, and track their tasks efficiently.

## 🎯 Project Overview

This is a Full Stack Developer assessment project demonstrating practical full-stack development skills with a focus on working functionality, clean architecture, security, and readable code.

---

## 📋 Features

### Authentication
- ✅ User registration with Name, Email, and Password
- ✅ Secure login and logout with JWT tokens
- ✅ Password hashing with bcrypt
- ✅ JWT-based authentication
- ✅ Secure logout using Redis token blacklisting
- ✅ Input validation using Zod schema

### Task Management
- ✅ Create, View, Edit, and Delete tasks
- ✅ Mark tasks as completed
- ✅ Search tasks by title
- ✅ Filter tasks by status (Pending, In Progress, Completed)
- ✅ Pagination for task lists
- ✅ Task fields: Title, Description, Status, Due Date, Created At, Updated At, User/Owner

### Frontend Features
- ✅ Responsive design (Desktop, Tablet, Mobile)
- ✅ Login and Registration pages
- ✅ Dashboard with task list/table
- ✅ Create/Edit task forms
- ✅ Search and filter functionality
- ✅ Form validation with error handling
- ✅ Loading, empty, and error states
- ✅ Toast notifications for user feedback

### Security
- ✅ User can only view and modify their own tasks (Backend enforced)
- ✅ Secure password hashing
- ✅ JWT token validation
- ✅ Redis-based secure logout

---

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT (JSON Web Tokens)
- **Caching/Session Management:** Redis
- **Validation:** Zod
- **Password Hashing:** bcrypt
- **Environment:** Nodemon (development)

### Frontend
- **Framework:** React
- **Build Tool:** Vite
- **State Management:** Context API
- **HTTP Client:** Axios
- **Notifications:** Toast/Toaster
- **Styling:** Tailwind Css
### Database
- **Primary DB:** PostgreSQL
- **Session Store:** Redis

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **PostgreSQL** (v12 or higher)
- **Redis** (v6 or higher)
- **Git**

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd task-management-system
```

### 2. Backend Setup

#### Install Backend Dependencies
```bash
cd backend
npm install
```

#### Create Environment Variables
Copy the `.envsample` file to `.env` and update with your configuration:

```bash
cp .envsample .env
```

#### Setup Database

Run the following command to set up the database:

```bash
npm run db:setup

This single command will:

- Run Prisma migrations to create all required database tables
- Seed the database with initial data

**Individual commands:**
```bash
# Run migrations
npm run db:migrate

# Seed database
npm run db:seed
```

#### Start Backend Server

**Development mode:**
```bash
npm run start:dev
```

**Production mode:**
```bash
npm start
```

The backend server will start on `http://localhost:{Port mention in env}`

---

### 3. Frontend Setup

#### Install Frontend Dependencies
```bash
cd frontend/vite-project
npm install
```

#### Create Environment Variables
Copy the `.envsample` file to `.env`:

```bash
cp .envsample .env
```


#### Start Frontend Development Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

---

## 🔑 Demo Credentials

For testing purposes, use the following demo account:

- **Email:** `demo@example.com`
- **Password:** *(Shared separately in email)*

---

## 📁 Project Structure

### Backend Structure
```
backend/
├── src/
│   ├── config/           # Configuration files (database,app etc.)
│   ├── controllers/       # Route controllers/handlers
│   ├── handlers/          # bussiness logic
│   ├── middlewares/       # Authentication, validation middleware
│   ├── json-schema/       # Zod validation schemas
│   ├── routes/            # API route definitions
│   ├── utils/             # Utility functions
│   └── constants/         # Public constants
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── migrations/        # Database migrations
├── .env                   # Environment variables (not committed)
├── .envsample             # Example environment variables
├── app.js                 # Express app setup
├── package.json           # Dependencies and scripts
```

### Frontend Structure
```
frontend/vite-project/
├── src/
│   ├── components/        # React components
│   ├── pages/             # Page components
│   ├── services/          # API service calls
│   ├── context/           # Context API setup
│   ├── hooks/             # Custom React hooks
│   ├── constants/         # App constants
│   ├── utils/             # Utility functions
│   ├── assets/            # Static assets
│   ├── App.jsx            # Main App component
│   ├── index.css          # Global styles
│   └── main.jsx           # Entry point
├── public/                # Public static files
├── dist/                  # Built files (production)
├── .env                   # Environment variables
├── .envsample             # Example environment variables
├── vite.config.js         # Vite configuration
├── package.json           # Dependencies and scripts
```

---

## 🔌 API Endpoints & Payloads

### Authentication Endpoints

#### 1. Register User
```
POST /api/auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123!"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (400/500):**
```json
{
  "success": false,
  "message": "Error message",
}
```

---

#### 2. Login User
```
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123!"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user-id",
      "name": "John Doe",
      "email": "john@example.com"
    },
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials",
  "error": "INVALID_CREDENTIALS"
}
```

---

#### 3. Logout User
```
POST /api/auth/logout
```


**Success Response (200):**
```json
{
  "success": true,
  "message": "User logged out successfully"
}
```

---

### Task Management Endpoints

#### 4. Get All Tasks
```
GET /api/tasks
```

**Query Parameters:**
```
?pageNo=1&limit=10&status=pending&title=task-title
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Tasks fetched successfully",
  "data": {
     "tasks": [
            {
                "id": 3,
                "title": "Complete Prisma integration",
                "description": "hello",
                "status": "PENDING",
                "dueDate": null,
                "createdAt": "2026-08-29T07:33:10.039Z"
            },]"totalCount": 5,
        "currentPage": 1,
        "totalPages": 1
  }
}
```

---

#### 5. Get Task By ID
```
GET /api/tasks/:id
```


**Success Response (200):**
```json
{
  "success": true,
 {
    "success": true,
    "data": {
        "task": {
    "id": "task-id",
    "title": "Complete project",
    "description": "Finish the task management system",
    "status": "In Progress",
    "dueDate": "2026-09-15T00:00:00Z",
    }
}
}
}
```

---

#### 6. Create Task
```
POST /api/tasks
```

**Request Body:**
```json
{
  "title": "Complete project",
  "description": "Finish the task management system",
  "status": "Pending",
  "dueDate": "2026-09-15T00:00:00Z"
}
```

**Success Response (201):**
```json
{
    "success": true,
    "data": {
        "message": "Task created successfully",
        "task": {
            "id": 9,
            "title": "Complete Prisma integration",
            "description": "Finish task CRUD APIs using Prisma",
            "status": "PENDING",
            "dueDate": "2026-09-05T18:30:00.000Z",
            "userId": 2
        }
    }
}

```

---

#### 7. Update Task
```
PUT /api/tasks/:id
```


**Request Body:**
```json
{
  "title": "Complete project",
  "description": "Finish the task management system",
  "status": "In Progress",
  "dueDate": "2026-09-15T00:00:00Z"
}
```

**Success Response (200):**
```json
{
    "success": true,
    "data": {
        "message": "Task updated successfully"
    }
}
```

---

#### 8. Delete Task
```
DELETE /api/tasks/:id
```

**Success Response (200):**
```json
{
  "success": true,
}
```

---

## 🔐 Security Features

1. **Password Hashing:** Passwords are hashed using bcrypt before storing in the database
2. **JWT Authentication:** Secure token-based authentication for API requests
3. **Authorization Middleware:** Backend enforces user authorization on all protected routes
4. **Secure Logout:** Redis-based token blacklisting ensures logged-out tokens are invalidated
5. **Input Validation:** Zod schema validation on all inputs
6. **Error Constants:** Standardized error handling across the application
7. **Environment Variables:** Sensitive data is stored in `.env` files (not committed)

---

## 🏃 Running the Application

### Option 1: Run Both Simultaneously

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend/vite-project
npm run dev
```

### Option 2: Production Build

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend/vite-project
npm run build
npm run preview
```

---

## 📊 Database Schema

### Users Table
- `id` - integer (Primary Key)
- `name` - String
- `email` - String (Unique)
- `password` - String (Hashed)
- `createdAt` - Timestamp
- `updatedAt` - Timestamp

### Tasks Table
- `id` - integer (Primary Key)
- `title` - String
- `description` - Text
- `status` - Enum (Pending, In Progress, Completed)
- `dueDate` - Timestamp
- `userId` - integer (Foreign Key to Users)
- `createdAt` - Timestamp
- `updatedAt` - Timestamp

See `backend/prisma/schema.prisma` for the complete schema.

---

## 🛠️ npm Scripts

### Backend Scripts
```bash
npm start              # Start production server
npm run start:dev      # Start development server with hot reload
npm run db:migrate     # Run pending migrations
npm run db:deploy      # Deploy migrations (production)
npm run db:seed        # Seed database with initial data
npm run db:setup       # Run migrations and seed (complete setup)
```

### Frontend Scripts
```bash
npm run dev            # Start development server
npm run build          # Build for production
npm run preview        # Preview production build
```

---

## 🐛 Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Change PORT in .env file or kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

**Database connection error:**
- Verify PostgreSQL is running
- Check DATABASE_URL in `.env`
- Ensure database exists and user has permissions

**Redis connection error:**
- Verify Redis is running
- Check REDIS_URL in `.env`
- Default: `redis://localhost:6379`

### Frontend Issues

**API call errors:**
- Verify backend is running on correct port
- Check VITE_BACKEND_API_URL in `.env`
- Clear browser cache and local storage

**Port already in use:**
```bash
# Vite will use next available port (5174, 5175, etc.)
```

---


## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [JWT Introduction](https://jwt.io/)
- [Zod Validation](https://zod.dev/)

---

## 📄 License

This project is submitted as part of a Full Stack Developer assessment.

---

## ✅ Checklist

- [✅] User authentication (Register, Login, Logout)
- [✅] Task CRUD operations
- [✅] Search and filter functionality
- [✅x] Pagination support
- [✅] Responsive design
- [✅] Secure password hashing
- [✅] JWT authentication
- [✅] Input validation with Zod
- [✅] Central error handling
- [✅] Toast notifications
- [✅] Redis-based secure logout
- [✅] Environment configuration

---


**Last Updated:** August 29, 2026  
**Version:** 1.0  