const express = require("express");
const cors = require("cors");
const http = require("http");
const mongoose = require("mongoose"); 
require("dotenv").config(); 
const { Server } = require("socket.io");
const messageRoutes = require("./routes/messageRoutes");
const chatSocket = require("./socket/chatSocket");
const app = express();
const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://myChatUser:chat123@cluster0.ura7dyi.mongodb.net/vedaz_chat?retryWrites=true&w=majority";
mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected: Vedaz Chat Database"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use("/messages", messageRoutes);
app.get("/", (req, res) => {
  res.send("🚀 Vedaz Chat Backend is Running...");
});
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", 
    methods: ["GET", "POST"],
    credentials: true 
  },
  allowEIO3: true 
});
chatSocket(io);
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Vedaz Chat Server running on http://localhost:${PORT}`);
});