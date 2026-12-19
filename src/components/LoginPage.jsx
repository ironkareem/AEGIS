import { useState } from "react";

function LoginPage({ users, onLoginSuccess, onBack }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    // Look up matching staff account in our local users table
    const matchedUser = users.find(
      (user) =>
        user.email.toLowerCase() === cleanEmail && user.password === password
    );

    if (!matchedUser) {
      setErrorMessage("Invalid email or password. Please try again.");
      return;
    }

    // Send the authenticated user object up to App.jsx
    onLoginSuccess(matchedUser);
  }

  return (
    <div style={{ maxWidth: "480px", margin: "0 auto" }}>
      <div className="card">
        <h2>Staff Login</h2>
        <p style={{ marginBottom: "16px", color: "#475569", fontSize: "0.9rem" }}>
          Restricted to authorized Dispatcher, Response Team, and Manager accounts.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Staff Email</label>
            <input
              id="email"
              type="email"
              placeholder="e.g., dispatcher@aegis.local"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {errorMessage && <p className="error-text">{errorMessage}</p>}

          <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
            <button type="submit" className="btn btn-primary">
              Sign In
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onBack}
            >
              Back to Home
            </button>
          </div>
        </form>
      </div>

      {/* Helper box for testing and live demo */}
      <div className="card">
        <h3>Demo Staff Accounts (Password: 123)</h3>
        <table>
          <thead>
            <tr>
              <th>Role</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.user_id}>
                <td>{user.role}</td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LoginPage;