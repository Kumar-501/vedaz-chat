import { useEffect, useState } from "react";
import Header from "../../components/Header/Header";
import Chat from "../../components/Chat/Chat";
import MessageInput from "../../components/MessageInput/MessageInput";
import { getMessages } from "../../services/api";
import "./ChatPage.css";
import socket from "../../services/socket";

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [typingUser, setTypingUser] = useState("");

  const loadMessages = async () => {
    try {
      const data = await getMessages();
      const formattedData = data.map(m => ({
        ...m,
        message: m.message || m.text
      }));
      setMessages(formattedData);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  useEffect(() => {
    loadMessages();

    socket.off("receiveMessage");
    socket.on("receiveMessage", (newMessage) => {
      setMessages((prev) => {
        const isDuplicate = prev.some(m => 
          m.timestamp === newMessage.timestamp && m.username === newMessage.username
        );
        if (isDuplicate) return prev;
        return [...prev, { ...newMessage, message: newMessage.message || newMessage.text }];
      });
    });

    socket.on("displayTyping", (data) => {
      setTypingUser(`${data.username} is typing...`);
    });

    socket.on("hideTyping", () => {
      setTypingUser("");
    });

    return () => {
      socket.off("receiveMessage");
      socket.off("displayTyping");
      socket.off("hideTyping");
    };
  }, []);

  return (
    <div className="chat-page">
      <Header />
      <Chat messages={messages} />
      
      {typingUser && (
        <div className="typing-indicator-container">
          <span className="typing-text">{typingUser}</span>
        </div>
      )}
      
      <MessageInput />
    </div>
  );
}

export default ChatPage;