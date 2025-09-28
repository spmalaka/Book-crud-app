Library Manager - MERN Stack Book CRUD App
A full-stack book management application built with MongoDB, Express.js, React, Node.js, and TypeScript.

🚀 Features
Add, edit, view, and delete books

Search books by title, author, or ISBN

Pagination for easy navigation

Responsive design with Tailwind CSS

Full TypeScript support

🛠️ Tech Stack
Frontend: React, TypeScript, Tailwind CSS, Axios
Backend: Node.js, Express, MongoDB, Mongoose, TypeScript

📦 Installation
Clone the repository

bash
git clone https://github.com/spmalaka/Book-crud-app.git
cd book-crud-app

Setup Backend

cd backend
npm install
# Create .env file with:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/bookstore
npm run dev

Setup Frontend

bash
cd frontend
npm install
npm run dev


🔧 Environment Setup
Backend (.env):

PORT=5000
MONGODB_URI=mongodb://localhost:27017/bookstore
NODE_ENV=development

🎯 Usage
Access frontend: http://localhost:5173

Backend API: http://localhost:5000/api/books

Add books using the "+ Add Book" button

Search using the search bar

Edit/Delete books using action buttons

📚 API Endpoints
GET /api/books - Get all books

POST /api/books - Create new book

PUT /api/books/:id - Update book

DELETE /api/books/:id - Delete book

🌐 Deployment
Recommended: Render.com for both frontend and backend
Database: MongoDB Atlas for production