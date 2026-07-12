import { useState } from "react";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");

  const handleLogin = () => {
    if (username.trim().length < 3) {
      alert("Username must be at least 3 characters.");
      return;
    }

    localStorage.setItem("username", username);
    window.location.href = "/chat";
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="login-page">
      <div className="bg-shape shape-1"></div>
      <div className="bg-shape shape-2"></div>
      <div className="bg-shape shape-3"></div>

      <div className="login-card">
        <div className="login-header">
          <div className="logo-wrapper">
            <span className="logo-pulse-ring"></span>
            <svg className="pulse-logo" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10l-5 5v-5H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>
              <circle cx="8" cy="11" r="1.4" fill="#4c1d95"/>
              <circle cx="12" cy="11" r="1.4" fill="#4c1d95"/>
              <circle cx="16" cy="11" r="1.4" fill="#4c1d95"/>
            </svg>
          </div>
          <h1>Vedaz Chat</h1>
          <p className="tagline">Real-Time Chat Application</p>
          <p className="welcome-msg">Welcome back! Please enter your details.</p>
        </div>

        <div className="login-body">
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <div className="input-wrapper">
              <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <input
                id="username"
                type="text"
                placeholder="Enter your username..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="off"
              />
            </div>
          </div>

          <button className="join-btn" onClick={handleLogin}>
            <span>Join Chat</span>
            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>

        <div className="login-footer">
          <p>Built with React, Node.js &amp; Socket.io</p>
        </div>
      </div>
    </div>
  );
}

export default Login;