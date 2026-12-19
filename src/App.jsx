import { useState } from "react";
import { loadDatabase, saveDatabase, resetDatabase } from "./data/storage";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import LoginPage from "./components/LoginPage";
import ReportPage from "./components/ReportPage";
import TrackPage from "./components/TrackPage";
import DispatcherDashboard from "./components/DispatcherDashboard";
import TeamDashboard from "./components/TeamDashboard";
import ManagerDashboard from "./components/ManagerDashboard";

function getCurrentTimestamp() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

function App() {
  const [db, setDb] = useState(() => loadDatabase());
  const [currentPage, setCurrentPage] = useState("landing");
  const [currentUser, setCurrentUser] = useState(null);
  const [trackedRef, setTrackedRef] = useState("");

  // Central helper: updates React state AND persists to localStorage
  function updateDatabase(nextDb) {
    setDb(nextDb);
    saveDatabase(nextDb);
  }

  // 1. Reporter creates an incident
  function handleCreateIncident(formData) {
    const nextNumber = db.incidents.length + 1;
    const timestamp = getCurrentTimestamp();

    const newIncident = {
      incident_id: `INC-${nextNumber}`,
      reference_number: `AEG-${1000 + nextNumber}`,
      category: formData.category,
      zone: formData.zone,
      location: formData.location,
      description: formData.description,
      reported_severity: formData.reported_severity,
      priority: null,
      status: "Submitted",
      reporter_contact: formData.reporter_contact,
      created_at: timestamp
    };

    const initialUpdate = {
      update_id: `UPD-${db.incident_updates.length + 1}`,
      incident_id: newIncident.incident_id,
      updated_by: "Public Reporter",
      status: "Submitted",
      description: "Incident report submitted by resident.",
      updated_at: timestamp
    };

    updateDatabase({
      ...db,
      incidents: [newIncident, ...db.incidents],
      incident_updates: [...db.incident_updates, initialUpdate]
    });

    return newIncident;
  }

  // 2. Dispatcher confirms priority and assigns a Response Team
  function handleAssignIncident(incidentId, priority, teamId) {
    const timestamp = getCurrentTimestamp();
    const team = db.teams.find((t) => t.team_id === teamId);
    const teamName = team ? team.team_name : teamId;

    const updatedIncidents = db.incidents.map((inc) =>
      inc.incident_id === incidentId
        ? { ...inc, priority, status: "Assigned" }
        : inc
    );

    const newAssignment = {
      assignment_id: `ASG-${db.assignments.length + 1}`,
      incident_id: incidentId,
      team_id: teamId,
      dispatcher_id: currentUser.user_id,
      assigned_at: timestamp
    };

    const newUpdate = {
      update_id: `UPD-${db.incident_updates.length + 1}`,
      incident_id: incidentId,
      updated_by: `${currentUser.name} (${currentUser.role})`,
      status: "Assigned",
      description: `Set priority to ${priority} and assigned to ${teamName}.`,
      updated_at: timestamp
    };

    updateDatabase({
      ...db,
      incidents: updatedIncidents,
      assignments: [...db.assignments, newAssignment],
      incident_updates: [...db.incident_updates, newUpdate]
    });
  }

  // 3. Response Team advances field status OR Dispatcher closes completed incident
  function handleUpdateStatus(incidentId, nextStatus, description) {
    const timestamp = getCurrentTimestamp();

    const updatedIncidents = db.incidents.map((inc) =>
      inc.incident_id === incidentId ? { ...inc, status: nextStatus } : inc
    );

    const newUpdate = {
      update_id: `UPD-${db.incident_updates.length + 1}`,
      incident_id: incidentId,
      updated_by: `${currentUser.name} (${currentUser.role})`,
      status: nextStatus,
      description,
      updated_at: timestamp
    };

    updateDatabase({
      ...db,
      incidents: updatedIncidents,
      incident_updates: [...db.incident_updates, newUpdate]
    });
  }

  // 4. Reset localStorage back to clean starter data for testing/demo
  function handleResetDemo() {
    const freshDb = resetDatabase();
    setDb(freshDb);
  }

  function handleNavigate(page) {
    if (page === "track") {
      setTrackedRef("");
    }
    setCurrentPage(page);
  }

  function handleGoToTrack(referenceNumber) {
    setTrackedRef(referenceNumber);
    setCurrentPage("track");
  }

  function handleLoginSuccess(user) {
    setCurrentUser(user);

    if (user.role === "Dispatcher") {
      setCurrentPage("dispatcher");
    } else if (user.role === "Response Team") {
      setCurrentPage("team");
    } else if (user.role === "Manager") {
      setCurrentPage("manager");
    }
  }

  function handleLogout() {
    setCurrentUser(null);
    setCurrentPage("landing");
  }

  function renderPage() {
    if (currentPage === "landing") {
      return <LandingPage onNavigate={handleNavigate} />;
    }

    if (currentPage === "login") {
      return (
        <LoginPage
          users={db.users}
          onLoginSuccess={handleLoginSuccess}
          onBack={() => handleNavigate("landing")}
        />
      );
    }

    if (currentPage === "report") {
      return (
        <ReportPage
          onCreateIncident={handleCreateIncident}
          onTrackIncident={handleGoToTrack}
          onBack={() => handleNavigate("landing")}
        />
      );
    }

    if (currentPage === "track") {
      return (
        <TrackPage
          db={db}
          initialReference={trackedRef}
          onBack={() => handleNavigate("landing")}
        />
      );
    }

    if (currentPage === "dispatcher" && currentUser?.role === "Dispatcher") {
      return (
        <DispatcherDashboard
          db={db}
          currentUser={currentUser}
          onAssignIncident={handleAssignIncident}
          onUpdateStatus={handleUpdateStatus}
          onResetDemo={handleResetDemo}
        />
      );
    }

    if (currentPage === "team" && currentUser?.role === "Response Team") {
      return (
        <TeamDashboard
          db={db}
          currentUser={currentUser}
          onUpdateStatus={handleUpdateStatus}
        />
      );
    }

    if (currentPage === "manager" && currentUser?.role === "Manager") {
      return <ManagerDashboard db={db} currentUser={currentUser} />;
    }

    return <LandingPage onNavigate={handleNavigate} />;
  }

  return (
    <div>
      <Navbar
        currentUser={currentUser}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />
      <main className="app-container">{renderPage()}</main>
    </div>
  );
}

export default App;