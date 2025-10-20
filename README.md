Library Manager - MERN Stack Book CRUD App
A full-stack book management application built with MongoDB, Express.js, React, Node.js, and TypeScript.

✨ Features

🔐 User Authentication - Register, login, and JWT-based session management

📖 Book Management - Full CRUD operations (Create, Read, Update, Delete)

👤 User-specific Data - Books are associated with authenticated users

🔍 Smart Search - Search books by title, author, or ISBN

🎯 Advanced Filtering - Filter by availability status (All, Available, Unavailable)

📄 Pagination - Navigate through your book collection easily

🎨 Modern UI - Clean, responsive design with Tailwind CSS

🛡️ Type Safety - Full TypeScript implementation

📱 Responsive - Works perfectly on desktop and mobile


🚀 Live Demo

Live application: [(https://book-crud-frontend.onrender.com)]

🛠️ Tech Stack

Frontend
* React - UI library
* TypeScript - Type safety
* Tailwind CSS - Styling
* Zustand - State management for authentication
* Axios - HTTP client
* React Router - Navigation
* Vite - Build tool

Backend
* Node.js - Runtime environment
* Express.js - Web framework
* TypeScript - Type safety
* MongoDB - Database
* Mongoose - ODM for MongoDB
* JWT - Authentication tokens
* bcryptjs - Password hashing
* CORS - Cross-origin resource sharing

Prerequisites
* Node.js (v18 or higher)
* MongoDB (local or MongoDB Atlas)
* npm or yarn


📦 Installation
1. Clone the repository
   
       git clone https://github.com/spmalaka/Book-crud-app.git
   
       cd book-crud-app

3. Setup Backend
   
       cd backend
   
       npm install
   
       npm run dev

5. Setup Frontend
   
       cd frontend
   
       npm install
   
       npm run dev


⚙️ Configuration

🔧 Environment Setup

# Create .env file
backend/.env:

    PORT=5000

    MONGODB_URI=mongodb://localhost:27017/bookstore

    JWT_SECRET=your-secret-jwt-key

    SESSION_SECRET=your-cookie-signing-secret

    JWT_EXPIRES_IN=7d

    NODE_ENV=development

# Create .env and .env.local files
frontend/.env (production):

    VITE_API_URL=https://book-crud-app-kh6u.onrender.com

    GENERATE_SOURCEMAP=false


frontend/.env.local (development, gitignored):

    VITE_API_URL=http://localhost:5000

    GENERATE_SOURCEMAP=false


🔐 Authentication Features
* User Registration - Create new accounts with email verification
* User Login - Secure JWT-based authentication
* Protected Routes - Books management requires authentication
* Password Hashing - Secure bcrypt password storage
* Session Management - Persistent login state with Zustand
* Route Guards - Automatic redirects for unauthenticated users


📚 API Endpoints

Authentication Endpoints

POST	/api/auth/register - Register new user

POST	/api/auth/login - User login

GET /api/auth/me - Get current user

POST /api/auth/logout - Logout and clear auth cookie

Book Endpoints (Protected)


GET /api/books - Get all books

GET	/api/books/:id	Get single book by ID

POST /api/books - Create new book

PUT /api/books/:id - Update book

DELETE /api/books/:id - Delete book


🌐 Deployment

Render.com

1. Backend: Deploy as Web Service
2. Frontend: Deploy as Static Site
3. Database: MongoDB Atlas
