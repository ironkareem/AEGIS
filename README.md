# AEGIS — Small-Town Incident Management System

A role-based incident management web application built with **React** and **Vite**. AEGIS enforces a structured 8-stage incident lifecycle (`Submitted → Assigned → Accepted → En Route → On Scene → In Progress → Completed → Closed`) across residents, dispatchers, response teams, and managers.

---

## Complete Role-by-Role Workflow

Follow these steps in order to walk through the full system from incident submission to oversight:

### 1. Report an Incident (Resident — No Login Required)
1. Open the app and select **Report Incident** from the landing page.
2. Fill in the **Category**, **Town Zone**, **Location**, **Severity**, and description, then submit.
3. Copy the generated Reference Number (e.g., `AEG-100x`). No account is required.

### 2. Triage & Assign (Dispatcher)
1. Go to **Staff Login** and sign in with `dispatcher@aegis.local` (password: `123`).
2. Use the **Town Zone** filter to locate incoming `Submitted` incidents in the queue.
3. Click **Triage & Assign** to open the deterministic rule-based triage panel:
   - Review the recommended **Priority Level**, **Response Unit**, and the exact reasoning behind the suggestion.
   - Accept the recommendation or override it manually, then assign the incident (status moves to `Assigned`).

### 3. Execute & Update Status (Response Team — 6 Isolated Units)
1. Sign out and log in as the assigned unit (for example, `fire@aegis.local`, password: `123`).
2. Role-Based Access Control (RBAC) filters the queue strictly by team ID, so each unit (Fire, Medical, Traffic, Security, Maintenance, Utility) only sees its own assigned tasks.
3. Advance the incident strictly one stage at a time using the progression button:
   `Assigned → Accepted → En Route → On Scene → In Progress → Completed`
   *(The state lookup map prevents skipping stages or closing incidents from the field.)*

### 4. Track Live Progress & Final Closure (Resident & Dispatcher)
1. **Resident Tracking:** Open **Track Incident** from the landing page and enter your Reference Number (`AEG-100x`) to view the live, timestamped status history across every stage.
2. **Dispatcher Verification & Closure:** Log back in as `dispatcher@aegis.local` (`123`) to review `Completed` incidents and mark them `Closed`. Only the Dispatcher has permission to close an incident.

### 5. Monitor Operations (Manager — Read-Only)
1. Log in with `manager@aegis.local` (password: `123`).
2. View live KPIs, category and status distributions, and per-team workload metrics.
3. All controls are strictly read-only—managers monitor performance without interfering with active field operations.

---

## Demo Staff Accounts

| Role | Email | Password |
| :--- | :--- | :--- |
| Dispatcher | `dispatcher@aegis.local` | `123` |
| Fire Response Unit | `fire@aegis.local` | `123` |
| Manager (Read-Only) | `manager@aegis.local` | `123` |

*(Additional response unit credentials are listed directly on the Staff Login screen.)*

---

## Tech Stack & Architecture

- **Frontend:** React, Vite, JavaScript (ES6+), CSS3
- **State & Persistence:** Browser `localStorage` wrapped in a single isolated storage module mirroring a normalized 5-table ERD (`Teams`, `Users`, `Incidents`, `Assignments`, `Incident_Updates`), allowing a future REST API and SQL backend migration with zero UI rewrites.


