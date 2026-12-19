import { useState } from "react";

// Enforces exact sequential response steps from the State Diagram
const NEXT_STATUS_MAP = {
  Assigned: "Accepted",
  Accepted: "En Route",
  "En Route": "On Scene",
  "On Scene": "In Progress",
  "In Progress": "Completed"
};

function getPriorityBadgeClass(priority) {
  if (!priority) return "badge badge-status";
  return `badge badge-${priority.toLowerCase()}`;
}

function TeamDashboard({ db, currentUser, onUpdateStatus }) {
  const [selectedIncidentId, setSelectedIncidentId] = useState(null);
  const [statusNote, setStatusNote] = useState("");
  const [feedback, setFeedback] = useState("");

  // Identify this user's Response Team
  const myTeam = db.teams.find((t) => t.team_id === currentUser.team_id);

  // Filter assignments strictly for this team's team_id
  const myAssignedIds = db.assignments
    .filter((a) => a.team_id === currentUser.team_id)
    .map((a) => a.incident_id);

  // Keep only incidents that appear in myAssignedIds
  const myIncidents = db.incidents.filter((inc) =>
    myAssignedIds.includes(inc.incident_id)
  );

  const selectedIncident = myIncidents.find(
    (inc) => inc.incident_id === selectedIncidentId
  );

  const nextStatus = selectedIncident
    ? NEXT_STATUS_MAP[selectedIncident.status]
    : null;

  function handleAdvanceStatus() {
    if (!selectedIncident || !nextStatus) return;

    const noteText =
      statusNote.trim() || `Status updated to ${nextStatus} by response unit.`;

    onUpdateStatus(selectedIncident.incident_id, nextStatus, noteText);
    setStatusNote("");
    setFeedback(
      `${selectedIncident.reference_number} moved to "${nextStatus}".`
    );
  }

  const selectedTimeline = selectedIncident
    ? db.incident_updates.filter(
        (u) => u.incident_id === selectedIncident.incident_id
      )
    : [];

  return (
    <div>
      <div className="card">
        <h2>{myTeam ? myTeam.team_name : "Response Team"} — Task Queue</h2>
        <p style={{ color: "#475569", fontSize: "0.92rem" }}>
          Showing only incidents assigned to your unit ({myIncidents.length}{" "}
          total).
        </p>
      </div>

      {feedback && (
        <div
          className="card"
          style={{ backgroundColor: "#f0fdf4", borderColor: "#86efac", color: "#166534" }}
        >
          <strong>{feedback}</strong>
        </div>
      )}

      <div className="card">
        <h3>Assigned Incidents</h3>
        {myIncidents.length === 0 ? (
          <p style={{ color: "#475569" }}>
            No incidents are currently assigned to your team.
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Ref #</th>
                <th>Category</th>
                <th>Zone & Location</th>
                <th>Priority</th>
                <th>Current Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {myIncidents.map((inc) => (
                <tr key={inc.incident_id}>
                  <td>
                    <strong>{inc.reference_number}</strong>
                  </td>
                  <td>{inc.category}</td>
                  <td>
                    {inc.zone} — {inc.location}
                  </td>
                  <td>
                    <span className={getPriorityBadgeClass(inc.priority)}>
                      {inc.priority}
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-status">{inc.status}</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        setSelectedIncidentId(inc.incident_id);
                        setFeedback("");
                      }}
                    >
                      Open Task
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedIncident && (
        <div className="card">
          <h3>
            Task {selectedIncident.reference_number} — {selectedIncident.category}
          </h3>
          <p style={{ marginBottom: "8px" }}>
            <strong>Location:</strong> {selectedIncident.zone} —{" "}
            {selectedIncident.location}
          </p>
          <p style={{ marginBottom: "8px" }}>
            <strong>Description:</strong> {selectedIncident.description}
          </p>
          <p style={{ marginBottom: "14px" }}>
            <strong>Current Status:</strong>{" "}
            <span className="badge badge-status">{selectedIncident.status}</span>
          </p>

          {nextStatus ? (
            <div
              style={{
                backgroundColor: "#f8fafc",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                padding: "16px",
                marginBottom: "16px"
              }}
            >
              <div className="form-group">
                <label htmlFor="statusNote">Field Update Note (Optional)</label>
                <input
                  id="statusNote"
                  type="text"
                  placeholder={`Add a note for "${nextStatus}"...`}
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                />
              </div>

              <button
                className={
                  nextStatus === "Completed" ? "btn btn-success" : "btn btn-primary"
                }
                onClick={handleAdvanceStatus}
              >
                Update Status to: {nextStatus}
              </button>
            </div>
          ) : (
            <p
              style={{
                backgroundColor: "#f0fdf4",
                border: "1px solid #86efac",
                borderRadius: "8px",
                padding: "12px",
                color: "#166534",
                marginBottom: "16px"
              }}
            >
              Field work is complete ({selectedIncident.status}). No further
              team action is required.
            </p>
          )}

          <h4 style={{ marginBottom: "8px" }}>Task Timeline</h4>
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
              {selectedTimeline.map((entry) => (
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
      )}
    </div>
  );
}

export default TeamDashboard;