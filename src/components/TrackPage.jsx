import { useState } from "react";

function getPriorityBadgeClass(priority) {
  if (!priority) return "badge badge-status";
  return `badge badge-${priority.toLowerCase()}`;
}

function TrackPage({ db, initialReference, onBack }) {
  const [searchInput, setSearchInput] = useState(initialReference || "");
  const [searchedCode, setSearchedCode] = useState(initialReference || "");

  function handleSearch(event) {
    event.preventDefault();
    setSearchedCode(searchInput.trim().toUpperCase());
  }

  // Find matching incident by reference_number
  const foundIncident = searchedCode
    ? db.incidents.find(
        (inc) => inc.reference_number.toUpperCase() === searchedCode
      )
    : null;

  // Look up assigned team via Assignments -> Teams foreign keys
  let assignedTeamName = "Not assigned yet";
  if (foundIncident) {
    const assignment = db.assignments.find(
      (item) => item.incident_id === foundIncident.incident_id
    );
    if (assignment) {
      const team = db.teams.find((t) => t.team_id === assignment.team_id);
      if (team) {
        assignedTeamName = team.team_name;
      }
    }
  }

  // Filter timeline updates belonging to this incident
  const timelineUpdates = foundIncident
    ? db.incident_updates.filter(
        (update) => update.incident_id === foundIncident.incident_id
      )
    : [];

  return (
    <div style={{ maxWidth: "750px", margin: "0 auto" }}>
      <div className="card">
        <h2>Track an Incident</h2>
        <p style={{ marginBottom: "14px", color: "#475569", fontSize: "0.92rem" }}>
          Enter your Reference Number to check status and response updates.
          (Sample codes: <strong>AEG-1001</strong>, <strong>AEG-1002</strong>)
        </p>

        <form onSubmit={handleSearch} style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            placeholder="e.g., AEG-1001"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            style={{
              flex: 1,
              padding: "9px 12px",
              border: "1px solid #cbd5e1",
              borderRadius: "6px",
              fontSize: "0.95rem"
            }}
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            Back
          </button>
        </form>

        {searchedCode && !foundIncident && (
          <p className="error-text" style={{ marginTop: "12px" }}>
            No incident found with Reference Number "{searchedCode}". Please check the code and try again.
          </p>
        )}
      </div>

      {foundIncident && (
        <>
          <div className="card">
            <h3>
              Incident {foundIncident.reference_number} — {foundIncident.category}
            </h3>

            <div className="grid-2" style={{ marginTop: "12px" }}>
              <div>
                <p>
                  <strong>Current Status:</strong>{" "}
                  <span className="badge badge-status">{foundIncident.status}</span>
                </p>
                <p style={{ marginTop: "8px" }}>
                  <strong>Priority:</strong>{" "}
                  <span className={getPriorityBadgeClass(foundIncident.priority)}>
                    {foundIncident.priority || "Pending Dispatcher Review"}
                  </span>
                </p>
                <p style={{ marginTop: "8px" }}>
                  <strong>Assigned Team:</strong> {assignedTeamName}
                </p>
              </div>

              <div>
                <p>
                  <strong>Zone:</strong> {foundIncident.zone}
                </p>
                <p style={{ marginTop: "8px" }}>
                  <strong>Location:</strong> {foundIncident.location}
                </p>
                <p style={{ marginTop: "8px" }}>
                  <strong>Submitted At:</strong> {foundIncident.created_at}
                </p>
              </div>
            </div>

            <p style={{ marginTop: "14px", paddingTop: "12px", borderTop: "1px solid #e2e8f0" }}>
              <strong>Description:</strong> {foundIncident.description}
            </p>
          </div>

          <div className="card">
            <h3>Progress Timeline ({timelineUpdates.length} Updates)</h3>
            <table>
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Updated By</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {timelineUpdates.map((entry) => (
                  <tr key={entry.update_id}>
                    <td>{entry.updated_at}</td>
                    <td>
                      <span className="badge badge-status">{entry.status}</span>
                    </td>
                    <td>{entry.updated_by}</td>
                    <td>{entry.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

export default TrackPage;