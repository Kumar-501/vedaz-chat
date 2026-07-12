# Vedaz Chat 💬

**Vedaz Chat** is a professional real-time messaging application built with the MERN stack (MongoDB, Express, React, Node.js) and Socket.io. This project was developed as a technical assignment to demonstrate proficiency in real-time communication, clean architecture, and cloud data persistence.

---

## 🚀 Features

### Core Requirements (Implemented)
- **Real-Time Communication**: Messages are delivered instantly without page refreshes using Socket.io.
- **Persistent Chat History**: All messages are stored in MongoDB Atlas; users can view history even after a refresh.
- **RESTful APIs**: Dedicated endpoints for fetching history and sending messages.
- **Clean UI**: A modern, responsive interface with a focus on user experience.
- **Message Timestamps**: Every message includes the exact time it was sent.

### Bonus Features (Implemented)
- **MongoDB Integration**: Full cloud database persistence using Mongoose.
- **Typing Indicator**: Real-time "User is typing..." feedback.
- **Dummy Authentication**: Username-based login system stored in LocalStorage.
- **Auto-Scroll**: The chat window automatically scrolls to the newest message using React Refs.
- **Emoji Support**: Integrated emoji picker for better communication.
- **Online Status**: Visual badges showing real-time connectivity status.

---

## 🛠️ Tech Stack

- **Frontend**: React (Vite), React Router DOM, Axios, Socket.io-client.
- **Backend**: Node.js, Express.js, Socket.io.
- **Database**: MongoDB Atlas (Cloud).
- **Styling**: Custom CSS3 (Flexbox/Grid), SVG icons.

---

## 📂 Project Structure

```text
Vedaz-Chat/
├── vedazchat-backend/        # Node.js + Express Server
│   ├── controllers/         # Logic for API endpoints
│   ├── models/              # Mongoose Schema (Message)
│   ├── routes/              # Express API Routes
│   ├── socket/              # Socket.io event logic (Typing, Messaging)
│   ├── .env                 # Environment Variables
│   └── server.js            # Main entry point & DB connection
└── vedazchat-frontend/       # React + Vite Client
    ├── src/
    │   ├── components/      # UI Components (Header, Chat, Input)
    │   ├── pages/           # View Pages (Login, ChatPage)
    │   ├── services/        # API and Socket.io configuration
    │   └── App.jsx          # Root component & Routing