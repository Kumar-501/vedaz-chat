import { useEffect, useRef } from "react";
import "./Chat.css";

function Chat({ messages }) {
  const currentUser = localStorage.getItem("username");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  return (
    <div className="chat-window" ref={scrollRef}>
      <div className="messages-list">
        {messages.length === 0 ? (
          <div className="no-messages">
            <div className="no-messages-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </div>
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isOwnMessage = msg.username === currentUser;

            return (
              <div
                key={`${msg.timestamp}-${index}`}
                className={`message-row ${isOwnMessage ? "row-own" : "row-others"}`}
              >
                {!isOwnMessage && (
                  <div className="message-avatar">
                    {msg.username?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="message-block">
                  {!isOwnMessage && <span className="sender-name">{msg.username}</span>}
                  <div className="message-bubble">
                    <p className="message-text">{msg.message || msg.text}</p>
                    <span className="message-time">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div style={{ float:"left", clear: "both" }}></div>
      </div>
    </div>
  );
}

export default Chat;