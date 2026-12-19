function Navbar({ currentUser, onNavigate, onLogout }) {
  function handleBrandClick() {
    // Only return to Landing Page when no staff member is logged in
    if (!currentUser) {
      onNavigate("landing");
    }
  }

  return (
    <header className="navbar">
      <div className="navbar-brand" onClick={handleBrandClick}>
        <span>AEGIS</span> — Incident Management System
      </div>

      <div className="navbar-actions">
        {currentUser ? (
          <>
            <span className="role-pill">
              {currentUser.name} ({currentUser.role})
            </span>
            <button className="btn btn-secondary" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <span className="role-pill">Public Resident</span>
            <button
              className="btn btn-secondary"
              onClick={() => onNavigate("landing")}
            >
              Home
            </button>
            <button
              className="btn btn-primary"
              onClick={() => onNavigate("login")}
            >
              Staff Login
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;