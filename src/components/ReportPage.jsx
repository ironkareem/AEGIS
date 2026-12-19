import { useState } from "react";
import { CATEGORIES, SEVERITIES, TOWN_ZONES } from "../data/initialData";

function ReportPage({ onCreateIncident, onTrackIncident, onBack }) {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [zone, setZone] = useState(TOWN_ZONES[0]);
  const [location, setLocation] = useState("");
  const [reportedSeverity, setReportedSeverity] = useState("Medium");
  const [description, setDescription] = useState("");
  const [reporterContact, setReporterContact] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [submittedIncident, setSubmittedIncident] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    // Validate required fields (trim removes accidental spaces)
    if (!location.trim() || !description.trim()) {
      setErrorMessage("Please fill in both the Exact Location and Description.");
      return;
    }

    // Send form data up to App.jsx to save and generate the Reference Number
    const created = onCreateIncident({
      category,
      zone,
      location: location.trim(),
      reported_severity: reportedSeverity,
      description: description.trim(),
      reporter_contact: reporterContact.trim()
    });

    // Show confirmation screen with the newly created incident
    setSubmittedIncident(created);
  }

  function handleReportAnother() {
    setLocation("");
    setDescription("");
    setReporterContact("");
    setReportedSeverity("Medium");
    setErrorMessage("");
    setSubmittedIncident(null);
  }

  // Confirmation View after successful submission
  if (submittedIncident) {
    return (
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <div className="card">
          <h2 style={{ color: "#15803d" }}>Incident Report Submitted</h2>
          <p style={{ marginBottom: "14px" }}>
            Your report has been logged with status{" "}
            <span className="badge badge-status">{submittedIncident.status}</span>.
            Save your Reference Number below to track progress:
          </p>

          <div
            style={{
              backgroundColor: "#f0fdf4",
              border: "1px solid #86efac",
              borderRadius: "8px",
              padding: "16px",
              textAlign: "center",
              marginBottom: "18px"
            }}
          >
            <div style={{ fontSize: "0.85rem", color: "#166534" }}>
              REFERENCE NUMBER
            </div>
            <div style={{ fontSize: "1.6rem", fontWeight: "700", color: "#14532d" }}>
              {submittedIncident.reference_number}
            </div>
          </div>

          <p style={{ fontSize: "0.92rem", color: "#475569", marginBottom: "16px" }}>
            <strong>Category:</strong> {submittedIncident.category} <br />
            <strong>Location:</strong> {submittedIncident.zone} — {submittedIncident.location}
          </p>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button
              className="btn btn-primary"
              onClick={() => onTrackIncident(submittedIncident.reference_number)}
            >
              Track This Incident
            </button>
            <button className="btn btn-secondary" onClick={handleReportAnother}>
              Submit Another Report
            </button>
            <button className="btn btn-secondary" onClick={onBack}>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Incident Report Form
  return (
    <div style={{ maxWidth: "650px", margin: "0 auto" }}>
      <div className="card">
        <h2>Report an Incident</h2>
        <p style={{ marginBottom: "16px", color: "#475569", fontSize: "0.92rem" }}>
          No account is required. Fields marked with * are mandatory.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="category">Incident Category *</label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="severity">Reported Severity *</label>
              <select
                id="severity"
                value={reportedSeverity}
                onChange={(e) => setReportedSeverity(e.target.value)}
              >
                {SEVERITIES.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="zone">Town Zone *</label>
              <select
                id="zone"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
              >
                {TOWN_ZONES.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="location">Exact Street / Landmark *</label>
              <input
                id="location"
                type="text"
                placeholder="e.g., 12 Main Street near City Clinic"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Incident Description *</label>
            <textarea
              id="description"
              rows="4"
              placeholder="Describe what happened clearly..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact">Contact Phone (Optional)</label>
            <input
              id="contact"
              type="text"
              placeholder="Optional phone number for follow-up"
              value={reporterContact}
              onChange={(e) => setReporterContact(e.target.value)}
            />
          </div>

          {errorMessage && <p className="error-text">{errorMessage}</p>}

          <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
            <button type="submit" className="btn btn-primary">
              Submit Report
            </button>
            <button type="button" className="btn btn-secondary" onClick={onBack}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ReportPage;