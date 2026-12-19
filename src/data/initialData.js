export const CATEGORIES = [
  "Fire and Smoke",
  "Medical Emergency",
  "Road Accident",
  "Traffic Obstruction",
  "Security Concern",
  "Public Facility Damage",
  "Utility Issue"
];

export const SEVERITIES = ["Low", "Medium", "High", "Critical"];

export const PRIORITIES = ["Low", "Medium", "High", "Critical"];

export const INCIDENT_STATUSES = [
  "Submitted",
  "Assigned",
  "Accepted",
  "En Route",
  "On Scene",
  "In Progress",
  "Completed",
  "Closed"
];

export const TOWN_ZONES = [
  "Downtown",
  "North District",
  "Main Highway",
  "Residential East",
  "Industrial Zone"
];

export const INITIAL_TEAMS = [
  { team_id: "T1", team_name: "Fire Response Unit", team_type: "Fire" },
  { team_id: "T2", team_name: "Emergency Medical Unit", team_type: "Medical" },
  { team_id: "T3", team_name: "Traffic & Road Safety Unit", team_type: "Traffic" },
  { team_id: "T4", team_name: "Public Security Unit", team_type: "Security" },
  { team_id: "T5", team_name: "Public Works & Maintenance", team_type: "Maintenance" },
  { team_id: "T6", team_name: "Water & Power Utility Unit", team_type: "Utility" }
];

export const INITIAL_USERS = [
  {
    user_id: "U1",
    name: "Sara Mansour",
    email: "dispatcher@aegis.local",
    password: "123",
    role: "Dispatcher",
    team_id: null
  },
  {
    user_id: "U2",
    name: "Karim Adel",
    email: "manager@aegis.local",
    password: "123",
    role: "Manager",
    team_id: null
  },
  {
    user_id: "U3",
    name: "Fire Unit Lead",
    email: "fire@aegis.local",
    password: "123",
    role: "Response Team",
    team_id: "T1"
  },
  {
    user_id: "U4",
    name: "Medical Unit Lead",
    email: "medical@aegis.local",
    password: "123",
    role: "Response Team",
    team_id: "T2"
  },
  {
    user_id: "U5",
    name: "Traffic Unit Lead",
    email: "traffic@aegis.local",
    password: "123",
    role: "Response Team",
    team_id: "T3"
  },
  {
    user_id: "U6",
    name: "Security Unit Lead",
    email: "security@aegis.local",
    password: "123",
    role: "Response Team",
    team_id: "T4"
  },
  {
    user_id: "U7",
    name: "Maintenance Lead",
    email: "maintenance@aegis.local",
    password: "123",
    role: "Response Team",
    team_id: "T5"
  },
  {
    user_id: "U8",
    name: "Utility Unit Lead",
    email: "utility@aegis.local",
    password: "123",
    role: "Response Team",
    team_id: "T6"
  }
];

export const INITIAL_INCIDENTS = [
  {
    incident_id: "INC-1",
    reference_number: "AEG-1001",
    category: "Fire and Smoke",
    zone: "Downtown",
    location: "14 Central Market St, near Old Bakery",
    description: "Heavy black smoke coming from a ground-floor storage room.",
    reported_severity: "Critical",
    priority: "Critical",
    status: "Assigned",
    reporter_contact: "010-555-0192",
    created_at: "2026-12-07 09:15"
  },
  {
    incident_id: "INC-2",
    reference_number: "AEG-1002",
    category: "Utility Issue",
    zone: "Residential East",
    location: "Block 4, Nile View Avenue",
    description: "Broken water main flooding the side street.",
    reported_severity: "Medium",
    priority: null,
    status: "Submitted",
    reporter_contact: "",
    created_at: "2026-12-07 10:40"
  }
];

export const INITIAL_ASSIGNMENTS = [
  {
    assignment_id: "ASG-1",
    incident_id: "INC-1",
    team_id: "T1",
    dispatcher_id: "U1",
    assigned_at: "2026-12-07 09:18"
  }
];

export const INITIAL_UPDATES = [
  {
    update_id: "UPD-1",
    incident_id: "INC-1",
    updated_by: "Public Reporter",
    status: "Submitted",
    description: "Incident report submitted by resident.",
    updated_at: "2026-12-07 09:15"
  },
  {
    update_id: "UPD-2",
    incident_id: "INC-1",
    updated_by: "Sara Mansour (Dispatcher)",
    status: "Assigned",
    description: "Set priority to Critical and assigned to Fire Response Unit.",
    updated_at: "2026-12-07 09:18"
  },
  {
    update_id: "UPD-3",
    incident_id: "INC-2",
    updated_by: "Public Reporter",
    status: "Submitted",
    description: "Incident report submitted by resident.",
    updated_at: "2026-12-07 10:40"
  }
];