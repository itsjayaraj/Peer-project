# Peer Project 🚀

A full-stack web application built using the MERN stack that allows users to explore, create, and manage projects, with commenting functionality.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Firebase

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## ✨ Features

- User Signup and Login
- Create Projects
- Explore Project Feed
- View Project Details
- Comment on Projects
- Frontend and Backend Integration

## 📁 Project Structure

```text
Peer-project/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── firebase.js
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/itsjayaraj/Peer-project.git
cd Peer-project
```

### 2. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

### 3. Setup Backend

Open another terminal:

```bash
cd backend
npm install
npm start
```

If your backend uses a different start script, use the command defined in its `package.json`.

## 🔐 Environment Variables

Configure your environment variables before running the application.

Create a `.env` file inside the backend folder and add the required values:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Add any other environment variables required by your application.

Never upload your actual `.env` file or secret keys to GitHub.

## 👨‍💻 Developer

**Jayaraj**

GitHub: https://github.com/itsjayaraj

---

⭐ If you find this project interesting, feel free to explore the repository!
