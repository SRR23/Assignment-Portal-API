# Task API

A robust RESTful API for managing educational assignments and submissions, built with Node.js, Express, and PostgreSQL. This API provides a complete solution for instructors to create assignments and students to submit their work with authentication and role-based access control.

## 🚀 Features

- **User Authentication & Authorization**
  - JWT-based authentication with refresh tokens
  - Role-based access control (Student/Instructor)
  - Secure password hashing with bcrypt

- **Assignment Management**
  - Create, view, and manage assignments
  - Set deadlines and descriptions
  - Instructor-only assignment creation

- **Submission System**
  - Students can submit assignments with URLs and notes
  - Track submission status (pending, accepted, rejected)
  - Provide feedback on submissions
  - Analytics for submission status

- **Database & ORM**
  - PostgreSQL database with Prisma ORM
  - Automatic migrations and schema management
  - Relational data modeling

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT, bcryptjs
- **Development**: Nodemon, dotenv

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- Node.js (v14 or higher)
- PostgreSQL database
- npm or yarn package manager

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/SRR23/Assignment-Portal-API.git
cd Assignment-Portal-API
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory with the following variables:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/task_api_db"
JWT_SECRET="your-super-secret-jwt-key"
PORT=3000
```

### 4. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev


### 5. Start the Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepassword123",
  "role": "student"
}
```

#### Login User
```http
POST /api/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

#### Refresh Token
```http
POST /api/token/refresh
Content-Type: application/json

{
  "refreshToken": "your-refresh-token"
}
```

### Assignment Endpoints

#### Get All Assignments
```http
GET /api/assignments
Authorization: Bearer <your-jwt-token>
```

#### Get Assignment by ID
```http
GET /api/assignments/:id
Authorization: Bearer <your-jwt-token>
```

#### Create Assignment (Instructor Only)
```http
POST /api/assignments
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "title": "JavaScript Fundamentals",
  "description": "Complete the JavaScript exercises in the provided repository",
  "deadline": "2024-01-15T23:59:59.000Z"
}
```

### Submission Endpoints

#### Get All Submissions
```http
GET /api/submissions
Authorization: Bearer <your-jwt-token>
```

#### Get Submission by ID
```http
GET /api/submissions/:id
Authorization: Bearer <your-jwt-token>
```

#### Create Submission (Student Only)
```http
POST /api/submissions
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "assignmentId": 1,
  "submissionUrl": "https://github.com/username/assignment-repo",
  "note": "Completed all exercises as requested"
}
```

#### Update Submission (Instructor Only)
```http
PUT /api/submissions/:id
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "status": "accepted",
  "feedback": "Excellent work! All requirements met."
}
```

#### Get Submission Analytics (Instructor Only)
```http
GET /api/submissions/analytics/status
Authorization: Bearer <your-jwt-token>
```

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Token Types
- **Access Token**: Short-lived token for API requests
- **Refresh Token**: Long-lived token for getting new access tokens

## 👥 User Roles

- **Student**: Can view assignments and create submissions
- **Instructor**: Can create assignments, view all submissions, and provide feedback

## 🗄️ Database Schema

The application uses the following main entities:

- **User**: Authentication and role management
- **Assignment**: Educational tasks with deadlines
- **Submission**: Student work submissions with status tracking
- **RefreshToken**: Token management for authentication

### Project Structure
```
src/
├── config/          # Database configuration
├── controllers/     # Request handlers
├── middleware/      # Authentication middleware
├── models/          # Data models
├── routes/          # API route definitions
└── index.js         # Application entry point
```
