import { useState } from "react";
import { PRIORITIES, TOWN_ZONES } from "../data/initialData";
import { suggestPriorityAndTeam } from "../data/priorityRules";

function getPriorityBadgeClass(priority) {
  if (!priority) return "badge badge-status";
  return `badge badge-${priority.toLowerCase()}`;
}

function DispatcherDashboard({
  db,
  currentUser,
  onAssignIncident,
  onUpdateStatus,
  onResetDemo
}) {
  const [selectedZone, setSelectedZone] = useState("All");
  const [selectedIncidentId, setSelectedIncidentId] = useState(null);

  // Form fields for assigning a Submitted incident
  const [chosenPriority, setChosenPriority] = useState("Medium");
  const [chosenTeamId, setChosenTeamId] = useState("T1");
  const [ruleReason, setRuleReason] = useState("");
  const [feedback, setFeedback] = useState("");

  // Helper: look up assigned team name for any incident
  function getAssignedTeamName(incidentId) {
    const assignment = db.assignments.find((a) => a.incident_id === incidentId);
    if (!assignment) return "Unassigned";
    const team = db.teams.find((t) => t.team_id === assignment.team_id);
    return team ? team.team_name : "Unknown Team";
  }

  // Filter queue by selected Town Zone
  const filteredIncidents =
    selectedZone === "All"
      ? db.incidents
      : db.incidents.filter((inc) => inc.zone === selectedZone);

  const selectedIncident = db.incidents.find(
    (inc) => inc.incident_id === selectedIncidentId
  );

  // Open an incident and pre-fill rule suggestions if it is still Submitted
  function handleSelectIncident(incident) {
    setSelectedIncidentId(incident.incident_id);
    setFeedback("");

    if (incident.status === "Submitted") {
      const suggestion = suggestPriorityAndTeam(
        incident.category,
        incident.reported_severity
      );
      setChosenPriority(suggestion.suggestedPriority);
      setChosenTeamId(suggestion.suggestedTeamId);
      setRuleReason(suggestion.reason);
    } else {
      setRuleReason("");
    }
  }

  function handleAssignSubmit(event) {
    event.preventDefault();
    if (!selectedIncident) return;

    onAssignIncident(selectedIncident.incident_id, chosenPriority, chosenTeamId);
    setFeedback(
      `Assigned ${selectedIncident.reference_number} with ${chosenPriority} priority.`
    );
  }

  function handleCloseIncident() {
    if (!selectedIncident) return;

    onUpdateStatus(
      selectedIncident.incident_id,
      "Closed",
      "Incident verified and officially closed by Dispatcher."
    );
    setFeedback(`Incident ${selectedIncident.reference_number} is now Closed.`);
  }

  const selectedTimeline = selectedIncident
    ? db.incident_updates.filter(
        (u) => u.incident_id === selectedIncident.incident_id
      )
    : [];

  return (
    <div>
      {/* Header & Demo Reset */}
      <div
        className="card"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px"
        }}
      >
        <div>
          <h2 style={{ marginBottom: "4px" }}>Dispatcher Dashboard</h2>
          <p style={{ color: "#475569", fontSize: "0.92rem" }}>
            Logged in as <strong>{currentUser.name}</strong>. Review new reports,
            confirm priorities, assign teams, and close completed incidents.
          </p>
        </div>
        <button className="btn btn-secondary" onClick={onResetDemo}>
          Reset Demo Data
        </button>
      </div>

      {/* Town Zone Overview (Simple Map-Style Filter) */}
      <div className="card">
        <h3>Town Zone Overview (Click a Zone to Filter)</h3>
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "10px"
          }}
        >
          <button
            className={`btn ${
              selectedZone === "All" ? "btn-primary" : "btn-secondary"
            }`}
            onClick={() => setSelectedZone("All")}
          >
            All Zones ({db.incidents.length})
          </button>

          {TOWN_ZONES.map((zone) => {
            const activeCount = db.incidents.filter(
              (inc) => inc.zone === zone && inc.status !== "Closed"
            ).length;
            return (
              <button
                key={zone}
                className={`btn ${
                  selectedZone === zone ? "btn-primary" : "btn-secondary"
                }`}
                onClick={() => setSelectedZone(zone)}
              >
                {zone} ({activeCount} active)
              </button>
            );
          })}
        </div>
      </div>

      {feedback && (
        <div
          className="card"
          style={{ backgroundColor: "#f0fdf4", borderColor: "#86efac", color: "#166534" }}
        >
          <strong>{feedback}</strong>
        </div>
      )}

      {/* Incident Queue Table */}
      <div className="card">
        <h3>
          Incident Queue — {selectedZone} ({filteredIncidents.length})
        </h3>
        <table>
          <thead>
            <tr>
              <th>Ref #</th>
              <th>Category</th>
              <th>Zone</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Assigned Team</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredIncidents.map((inc) => (
              <tr key={inc.incident_id}>
                <td>
                  <strong>{inc.reference_number}</strong>
                </td>
                <td>{inc.category}</td>
                <td>{inc.zone}</td>
                <td>
                  <span className={getPriorityBadgeClass(inc.priority)}>
                    {inc.priority || "Pending"}
                  </span>
                </td>
                <td>
                  <span className="badge badge-status">{inc.status}</span>
                </td>
                <td>{getAssignedTeamName(inc.incident_id)}</td>
                <td>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleSelectIncident(inc)}
                  >
                    {inc.status === "Submitted"
                      ? "Triage & Assign"
                      : inc.status === "Completed"
                      ? "Review & Close"
                      : "View"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Selected Incident Detail & Action Panel */}
      {selectedIncident && (
        <div className="card">
          <h3>
            Managing {selectedIncident.reference_number} — {selectedIncident.category}
          </h3>
          <p style={{ marginBottom: "8px" }}>
            <strong>Location:</strong> {selectedIncident.zone} —{" "}
            {selectedIncident.location}
          </p>
          <p style={{ marginBottom: "8px" }}>
            <strong>Description:</strong> {selectedIncident.description}
          </p>
          <p style={{ marginBottom: "14px" }}>
            <strong>Reported Severity:</strong> {selectedIncident.reported_severity} |{" "}
            <strong>Current Status:</strong>{" "}
            <span className="badge badge-status">{selectedIncident.status}</span>
          </p>

          {/* Action 1: Assign Submitted Incident using Rule Engine */}
          {selectedIncident.status === "Submitted" && (
            <form
              onSubmit={handleAssignSubmit}
              style={{
                backgroundColor: "#f8fafc",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                padding: "16px",
                marginBottom: "16px"
              }}
            >
              <h4 style={{ marginBottom: "8px" }}>
                Rule-Based Recommendation & Team Assignment
              </h4>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "#334155",
                  marginBottom: "12px"
                }}
              >
                <strong>System Suggestion Reason:</strong> {ruleReason}
              </p>

              <div className="grid-2">
                <div className="form-group">
                  <label htmlFor="prioritySelect">Confirmed Priority</label>
                  <select
                    id="prioritySelect"
                    value={chosenPriority}
                    onChange={(e) => setChosenPriority(e.target.value)}
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="teamSelect">Assign Response Team</label>
                  <select
                    id="teamSelect"
                    value={chosenTeamId}
                    onChange={(e) => setChosenTeamId(e.target.value)}
                  >
                    {db.teams.map((team) => (
                      <option key={team.team_id} value={team.team_id}>
                        {team.team_name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary">
                Confirm Priority & Assign Team
              </button>
            </form>
          )}

          {/* Action 2: Close Completed Incident */}
          {selectedIncident.status === "Completed" && (
            <div
              style={{
                backgroundColor: "#f0fdf4",
                border: "1px solid #86efac",
                borderRadius: "8px",
                padding: "16px",
                marginBottom: "16px"
              }}
            >
              <p style={{ marginBottom: "10px" }}>
                The response team has marked this incident as{" "}
                <strong>Completed</strong>. Verify the timeline below and close it.
              </p>
              <button className="btn btn-success" onClick={handleCloseIncident}>
                Close Incident
              </button>
            </div>
          )}

          {/* Progress History */}
          <h4 style={{ marginBottom: "8px" }}>Progress Timeline</h4>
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

export default DispatcherDashboard;