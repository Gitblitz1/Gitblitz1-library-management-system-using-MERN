# Library Management System

A full-stack Library Management System built with React, Node.js, Express, and MongoDB.

## Features

- **User Authentication**: JWT-based login/register system
- **Role-based Access**: Admin and Member roles with different permissions
- **Book Management**: Add, edit, delete, and view books
- **Borrow/Return System**: Members can borrow and return books
- **Search & Filters**: Advanced book search and filtering
- **Responsive Design**: Mobile-friendly interface with dark mode
- **Admin Dashboard**: Manage users and view system statistics

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router
- React Hook Form
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Swagger API Documentation

## Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Docker (optional)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd library-management-system
Install backend dependencies:

bash
cd backend
npm install
Install frontend dependencies:

bash
cd ../frontend
npm install
Environment Setup:

Backend: Copy .env.example to .env and configure your settings

Frontend: Copy .env.example to .env and configure your settings

Start the development servers:

bash
# Backend (from backend directory)
npm run dev

# Frontend (from frontend directory, in a new terminal)
npm run dev
Using Docker
Start all services:

bash
docker-compose up -d
Access the application:

Frontend: http://localhost:3000

Backend API: http://localhost:5000

API Documentation: http://localhost:5000/api-docs

Default Accounts
Admin Account
Email: admin@example.com

Password: password123

Member Account
Email: member@example.com

Password: password123

API Documentation
Swagger documentation is available at /api-docs when the backend server is running.

Testing
Backend Tests
bash
cd backend
npm test
Frontend Tests
bash
cd frontend
npm test
Deployment
Backend Deployment (Render/Heroku)
Set environment variables

Connect your repository

Deploy

Frontend Deployment (Vercel/Netlify)
Set VITE_API_BASE_URL to your deployed backend URL

Connect your repository

Deploy

Database Deployment
Use MongoDB Atlas for production database

Project Structure
text
library-management-system/
├── backend/
│   ├── config/          # Database and Swagger configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── utils/          # Utility functions
│   ├── tests/          # Test files
│   └── server.js       # Entry point
├── frontend/
│   ├── public/         # Static assets
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── pages/      # Page components
│   │   ├── context/    # React context providers
│   │   ├── services/   # API services
│   │   ├── hooks/      # Custom React hooks
│   │   ├── utils/      # Utility functions
│   │   └── styles/     # CSS styles
│   └── vite.config.js # Vite configuration
└── docker-compose.yml  # Docker configuration
Contributing
Fork the repository

Create a feature branch

Commit your changes

Push to the branch

Create a Pull Request

License
This project is licensed under the MIT License.

text

## Additional Files

### Backend .env
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/library_management
JWT_SECRET=your_jwt_secret_here_change_in_production
JWT_EXPIRE=30d
Frontend .env
env
VITE_API_BASE_URL=http://localhost:5000/api
This completes the full-stack Library Management System implementation. The code follows the specified folder structure and includes all required features:

✅ Backend: Node.js + Express + MongoDB with JWT authentication, role-based access, Swagger documentation, error handling, and tests
✅ Frontend: React + Vite + Tailwind with authentication, book management, responsive design, context API, and custom hooks
✅ Docker setup with docker-compose for easy deployment
✅ Comprehensive documentation and testing

The application is production-ready with proper error handling, validation, security measures, and a clean, modular code structure.
