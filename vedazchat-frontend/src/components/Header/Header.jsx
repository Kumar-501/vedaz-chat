import "./Header.css";

function Header() {
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("username");
    window.location.href = "/";
  };

  return (
    <header className="header-nav">
      <div className="header-container">

        <div className="header-left">
          <div className="logo-box">
            <span className="logo-pulse-ring"></span>
            <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="logo-icon">
              <path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10l-5 5v-5H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>
              <circle cx="8" cy="11" r="1.4" fill="#4c1d95"/>
              <circle cx="12" cy="11" r="1.4" fill="#4c1d95"/>
              <circle cx="16" cy="11" r="1.4" fill="#4c1d95"/>
            </svg>
          </div>
          <div className="brand-text">
            <h1>Vedaz Chat</h1>
          </div>
        </div>

        <div className="header-center">
          <div className="status-badge">
            <span className="status-dot"></span>
            <span className="status-label">Online</span>
          </div>
        </div>

        <div className="header-right">
          <div className="user-badge">
            <div className="user-avatar">
              {username ? username.charAt(0).toUpperCase() : "U"}
            </div>
            <div className="user-details">
              <span className="welcome-label">Welcome,</span>
              <span className="username-display">{username || "User"}</span>
            </div>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
          </button>
        </div>

      </div>
    </header>
  );
}

export default Header;