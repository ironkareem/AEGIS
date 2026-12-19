const CATEGORY_TO_TEAM = {
  "Fire and Smoke": "T1",
  "Medical Emergency": "T2",
  "Road Accident": "T3",
  "Traffic Obstruction": "T3",
  "Security Concern": "T4",
  "Public Facility Damage": "T5",
  "Utility Issue": "T6"
};

export function suggestPriorityAndTeam(category, reportedSeverity) {
  const suggestedTeamId = CATEGORY_TO_TEAM[category] || "T5";

  let suggestedPriority = "Medium";
  let reason = "Standard response priority based on reported severity.";

  if (category === "Fire and Smoke" || category === "Medical Emergency") {
    suggestedPriority = "Critical";
    reason = "Life-safety category automatically escalates priority to Critical.";
  } else if (category === "Road Accident" || category === "Security Concern") {
    if (reportedSeverity === "Critical") {
      suggestedPriority = "Critical";
      reason = "High-risk category combined with Critical reported severity.";
    } else {
      suggestedPriority = "High";
      reason = "Road accidents and security concerns default to High priority.";
    }
  } else {
    suggestedPriority = reportedSeverity || "Medium";
    reason = `Infrastructure/utility issue matched to reported severity (${suggestedPriority}).`;
  }

  return {
    suggestedPriority,
    suggestedTeamId,
    reason
  };
}