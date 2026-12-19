import {
  INITIAL_TEAMS,
  INITIAL_USERS,
  INITIAL_INCIDENTS,
  INITIAL_ASSIGNMENTS,
  INITIAL_UPDATES
} from "./initialData";

const STORAGE_KEY = "aegis_database_v1";

function createSeedDatabase() {
  return {
    teams: INITIAL_TEAMS,
    users: INITIAL_USERS,
    incidents: INITIAL_INCIDENTS,
    assignments: INITIAL_ASSIGNMENTS,
    incident_updates: INITIAL_UPDATES
  };
}

export function loadDatabase() {
  const savedText = localStorage.getItem(STORAGE_KEY);

  if (!savedText) {
    const initialDb = createSeedDatabase();
    saveDatabase(initialDb);
    return initialDb;
  }

  try {
    return JSON.parse(savedText);
  } catch (error) {
    console.error("Failed to parse saved AEGIS data, resetting:", error);
    const fallbackDb = createSeedDatabase();
    saveDatabase(fallbackDb);
    return fallbackDb;
  }
}

export function saveDatabase(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

export function resetDatabase() {
  const freshDb = createSeedDatabase();
  saveDatabase(freshDb);
  return freshDb;
}