function LandingPage({ onNavigate }) {
  return (
    <div>
      <div className="card">
        <h2>Welcome to AEGIS</h2>
        <p style={{ color: "#475569" }}>
          Small-Town Incident Management System. Residents can submit and track
          incidents directly without creating an account.
        </p>
      </div>

      <div className="grid-3">
        <div className="card">
          <h3>Report an Incident</h3>
          <p style={{ marginBottom: "16px", color: "#475569" }}>
            Submit a new safety, medical, traffic, or utility incident in town.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => onNavigate("report")}
          >
            Report Incident
          </button>
        </div>

        <div className="card">
          <h3>Track Status</h3>
          <p style={{ marginBottom: "16px", color: "#475569" }}>
            Check live progress using your incident Reference Number (e.g., AEG-1001).
          </p>
          <button
            className="btn btn-secondary"
            onClick={() => onNavigate("track")}
          >
            Track Incident
          </button>
        </div>

        <div className="card">
          <h3>Authorized Staff</h3>
          <p style={{ marginBottom: "16px", color: "#475569" }}>
            Login for Dispatchers, Response Teams, and the Town Manager.
          </p>
          <button
            className="btn btn-secondary"
            onClick={() => onNavigate("login")}
          >
            Staff Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;