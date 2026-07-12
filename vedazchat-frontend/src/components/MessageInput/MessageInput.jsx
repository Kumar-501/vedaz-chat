import { useState, useRef, useEffect } from "react";
import EmojiPicker from "emoji-picker-react";
import "./MessageInput.css";
import { sendMessage } from "../../services/api";
import socket from "../../services/socket";

function MessageInput() {
  const [message, setMessage] = useState("");
  const [showPicker, setShowPicker] = useState(false);
  const inputRef = useRef(null);
  const pickerRef = useRef(null);
  const username = localStorage.getItem("username");

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setShowPicker(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setMessage(val);

    if (val.length > 0) {
      socket.emit("typing", { username });
    } else {
      socket.emit("stopTyping");
    }
  };

  const handleSend = async () => {
    if (!message.trim()) return;

    const newMessage = {
      username: username,
      message: message,
      timestamp: new Date().toISOString(),
    };

    try {
      socket.emit("sendMessage", newMessage);
      socket.emit("stopTyping"); 
      await sendMessage(newMessage);
      setMessage("");
      setShowPicker(false);
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  const onEmojiClick = (emojiData) => {
    const start = inputRef.current.selectionStart;
    const end = inputRef.current.selectionEnd;
    const text = message.substring(0, start) + emojiData.emoji + message.substring(end);
    setMessage(text);
    setShowPicker(false);
    setTimeout(() => inputRef.current.focus(), 0);
  };

  return (
    <div className="message-composer-container">
      <div className="composer-inner" ref={pickerRef}>
        {showPicker && (
          <div className="emoji-picker-wrapper">
            <EmojiPicker onEmojiClick={onEmojiClick} theme="light" width="100%" height="400px" />
          </div>
        )}
        <button className={`action-btn emoji-btn ${showPicker ? 'active-link' : ''}`} type="button" onClick={() => setShowPicker(!showPicker)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
        </button>
        <div className="input-wrapper">
          <input 
            ref={inputRef} 
            type="text" 
            className="main-chat-input" 
            placeholder="Type your message..." 
            value={message} 
            onChange={handleInputChange} 
            onKeyDown={handleKeyDown} 
          />
        </div>
        <button className={`send-btn ${message.trim() ? 'active' : ''}`} onClick={handleSend} disabled={!message.trim()}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="send-icon"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </div>
    </div>
  );
}

export default MessageInput;