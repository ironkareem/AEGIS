import { CATEGORIES, INCIDENT_STATUSES } from "../data/initialData";

function ManagerDashboard({ db, currentUser }) {
  const totalIncidents = db.incidents.length;
  const openIncidents = db.incidents.filter(
    (inc) => inc.status !== "Closed"
  ).length;
  const closedIncidents = db.incidents.filter(
    (inc) => inc.status === "Closed"
  ).length;
  const criticalIncidents = db.incidents.filter(
    (inc) => inc.priority === "Critical"
  ).length;

  return (
    <div>
      <div className="card">
        <h2>Manager Oversight Dashboard (Read-Only)</h2>
        <p style={{ color: "#475569", fontSize: "0.92rem" }}>
          Welcome, <strong>{currentUser.name}</strong>. Live operational
          overview across all town zones and response teams.
        </p>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid-3">
        <div className="card">
          <div style={{ fontSize: "0.88rem", color: "#475569" }}>
            Total Incidents
          </div>
          <div style={{ fontSize: "2rem", fontWeight: "700", color: "#0f172a" }}>
            {totalIncidents}
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: "0.88rem", color: "#475569" }}>
            Active / Open Incidents
          </div>
          <div style={{ fontSize: "2rem", fontWeight: "700", color: "#2563eb" }}>
            {openIncidents}
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: "0.88rem", color: "#475569" }}>
            Critical Priority / Closed
          </div>
          <div style={{ fontSize: "2rem", fontWeight: "700", color: "#dc2626" }}>
            {criticalIncidents}{" "}
            <span style={{ fontSize: "1rem", color: "#16a34a" }}>
              ({closedIncidents} closed)
            </span>
          </div>
        </div>
      </div>

      {/* Category & Status Distributions */}
      <div className="grid-2">
        <div className="card">
          <h3>Incidents by Category</h3>
          {CATEGORIES.map((category) => {
            const count = db.incidents.filter(
              (inc) => inc.category === category
            ).length;
            const percent =
              totalIncidents > 0 ? Math.round((count / totalIncidents) * 100) : 0;

            return (
              <div key={category} style={{ marginBottom: "10px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.88rem",
                    marginBottom: "3px"
                  }}
                >
                  <span>{category}</span>
                  <strong>{count}</strong>
                </div>
                <div
                  style={{
                    backgroundColor: "#e2e8f0",
                    height: "8px",
                    borderRadius: "4px",
                    overflow: "hidden"
                  }}
                >
                  <div
                    style={{
                      width: `${percent}%`,
                      backgroundColor: "#2563eb",
                      height: "100%"
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="card">
          <h3>Incidents by Status</h3>
          {INCIDENT_STATUSES.map((status) => {
            const count = db.incidents.filter(
              (inc) => inc.status === status
            ).length;
            const percent =
              totalIncidents > 0 ? Math.round((count / totalIncidents) * 100) : 0;

            return (
              <div key={status} style={{ marginBottom: "10px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.88rem",
                    marginBottom: "3px"
                  }}
                >
                  <span>{status}</span>
                  <strong>{count}</strong>
                </div>
                <div
                  style={{
                    backgroundColor: "#e2e8f0",
                    height: "8px",
                    borderRadius: "4px",
                    overflow: "hidden"
                  }}
                >
                  <div
                    style={{
                      width: `${percent}%`,
                      backgroundColor: "#0f172a",
                      height: "100%"
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Team Activity & Workload Table */}
      <div className="card">
        <h3>Response Team Workload</h3>
        <table>
          <thead>
            <tr>
              <th>Team</th>
              <th>Type</th>
              <th>Total Assigned</th>
              <th>Active Tasks</th>
              <th>Completed / Closed</th>
            </tr>
          </thead>
          <tbody>
            {db.teams.map((team) => {
              const teamIncidentIds = db.assignments
                .filter((a) => a.team_id === team.team_id)
                .map((a) => a.incident_id);

              const teamIncidents = db.incidents.filter((inc) =>
                teamIncidentIds.includes(inc.incident_id)
              );

              const doneCount = teamIncidents.filter(
                (inc) => inc.status === "Completed" || inc.status === "Closed"
              ).length;

              const activeCount = teamIncidents.length - doneCount;

              return (
                <tr key={team.team_id}>
                  <td>
                    <strong>{team.team_name}</strong>
                  </td>
                  <td>{team.team_type}</td>
                  <td>{teamIncidents.length}</td>
                  <td>{activeCount}</td>
                  <td>{doneCount}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManagerDashboard;