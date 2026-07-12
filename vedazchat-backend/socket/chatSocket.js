const Message = require("../models/Message");

function chatSocket(io) {
  io.on("connection", (socket) => {
    console.log("✅ User Connected:", socket.id);

    socket.on("sendMessage", async (data) => {
      try {
        const newMessage = new Message({
          username: data.username,
          text: data.message, 
          timestamp: new Date(),
        });

        const savedMessage = await newMessage.save();

        io.emit("receiveMessage", {
          ...savedMessage._doc,
          message: savedMessage.text 
        });
      } catch (error) {
        console.error("❌ Socket Error (Save Message):", error);
      }
    });

    socket.on("typing", (data) => {
      socket.broadcast.emit("displayTyping", data);
    });

    socket.on("stopTyping", () => {
      socket.broadcast.emit("hideTyping");
    });

    socket.on("disconnect", () => {
      console.log("❌ User Disconnected:", socket.id);
    });
  });
}

module.exports = chatSocket;