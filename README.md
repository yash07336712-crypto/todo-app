# 🚀 Full Stack To-Do App (MERN + Tailwind)

A modern full-stack To-Do application built as part of my Full Stack Development internship journey.  
This project demonstrates CRUD operations, REST APIs, MongoDB integration, and a clean responsive UI built with React + Tailwind CSS.

---

## 📌 Features

- ➕ Create tasks
- 📄 View all tasks
- ✏️ Edit tasks
- ❌ Delete tasks
- ✅ Mark tasks as completed / pending
- 🔁 Toggle task status
- 🔍 Filter tasks (All / Completed / Pending)
- 📊 Live stats dashboard (Total / Completed / Pending)
- 📱 Fully responsive UI
- ⚡ REST API integration
- ⏳ Loading & empty states
- 🎨 Modern UI with Tailwind CSS

---

## 🛠️ Tech Stack

### Frontend:
- React (Vite)
- Tailwind CSS
- Axios

### Backend:
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

---

## 📂 Project Structure


todo-app/
│
├── client/ # Frontend (React + Vite)
├── server/ # Backend (Node + Express + MongoDB)


---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/todo-app.git
cd todo-app
2️⃣ Backend Setup
cd server
npm install

Create a .env file inside server/:

PORT=5000
MONGODB_URI=your_mongodb_connection_string

Run backend:

npm run dev
3️⃣ Frontend Setup
cd client
npm install
npm run dev

Frontend runs on:

http://localhost:5173

Backend runs on:

http://localhost:5000
📊 API Endpoints
Method	Endpoint	Description
GET	/api/tasks	Get all tasks
POST	/api/tasks	Create task
PUT	/api/tasks/:id	Update task
PATCH	/api/tasks/:id/toggle	Toggle task status
DELETE	/api/tasks/:id	Delete task
📸 Screenshots

D:/todo-app/screenshots/to-do-app.png


📚 What I Learned
Full Stack MERN development
REST API design & integration
MongoDB schema design
React state management with hooks
Tailwind CSS styling
Real-world CRUD architecture
Git & GitHub workflow
🚀 Future Improvements
Authentication (Login/Signup)
Drag & drop task sorting
Due dates & reminders
Deployment (Vercel + Render)
Dark mode
👨‍💻 Author

Built by [Your Name]
Internship Project — Full Stack Development Journey

🏷️ Hashtags

#React #NodeJS #ExpressJS #MongoDB #FullStack #MERN #TailwindCSS #WebDevelopment #Internship #Projects #JavaScript #Frontend #Backend