# Job Cards Portal

A full-stack job card manager built with React (Vite) frontend and Express + MySQL backend.

## Overview

This project displays job listings from an external source (`Himalayas.app`) and allows users to create, save, and delete custom job cards. The frontend fetches data from the backend API, and the backend stores manual jobs in MySQL while also offering save/delete support for external jobs.

## Repository Structure

- `backend/`
  - `server.js` — Express server and MySQL integration.
  - `package.json` — backend dependencies and scripts.
  - `.env` — environment variables for database connection.
- `react/`
  - `src/` — React components and application logic.
    - `App.jsx` — main UI, job fetching, search, infinite scroll, tabs, save/delete.
    - `components/JobForm.jsx` — manual job creation form.
    - `components/Card.jsx` — job card display and actions.
  - `package.json` — frontend dependencies and Vite scripts.
  - `vite.config.js` — Vite configuration.

## How It Works

### Frontend

- The frontend runs in `react/` using Vite.
- `App.jsx` fetches jobs from the backend API at `http://localhost:5000/api/jobs`.
- It supports:
  - `all` tab: manual jobs from the database + external Himalayas jobs.
  - `saved` tab: only saved jobs stored in the backend.
  - search by job title, company, or location.
  - infinite scroll for external job pagination.
  - manual job creation through `JobForm.jsx`.
  - save/unsave and delete actions.
- `Card.jsx` renders each job with logo, company, role, tags, salary, location, and apply button.

### Backend

- The backend runs in `backend/` using Express and `mysql2/promise`.
- `server.js`:
  - loads environment variables with `dotenv`.
  - connects to MySQL and creates the database/table if missing.
  - supports migrations by adding missing columns automatically.
  - fetches external job data from Himalayas API and maps it to the app's card model.
  - exposes REST APIs for job retrieval, creation, saving, and deletion.

### Key API Endpoints

- `GET /api/jobs` — fetch jobs.
  - query params: `q`, `tab`, `page`, `limit`.
  - `tab=all` returns manual jobs plus external jobs.
  - `tab=saved` returns saved jobs from the database.
- `POST /api/jobs` — add a manual job card.
- `PUT /api/jobs/:id/toggle-save` — toggle saved state for a manual job.
- `POST /api/jobs/external-save` — save or unsave an external Himalayas job.
- `DELETE /api/jobs/:id` — delete a manual job.
- `DELETE /api/jobs/external/:guid` — delete a saved external job by GUID.

## Backend Implementation Details

- Database configuration uses env vars:
  - `DB_HOST`
  - `DB_USER`
  - `DB_PASSWORD`
  - `DB_PORT`
  - `DB_NAME`
- The server creates the `jobs_db` database by default.
- The `jobs` table stores both manual jobs and external saved jobs.
- External jobs are normalized and may include fields such as `guid`, `company`, `logo`, `postedTime`, `role`, `tags`, `salary`, `location`, and `applicationLink`.
- `formatSalary()` converts USD values to INR and formats salary ranges using `₹` and LPA conventions.
- `relativeTime()` converts post timestamps into friendly strings like `Just now`, `2 hours ago`, or `1 month ago`.

## Frontend Implementation Details

- Manual job creation is handled by `JobForm.jsx`.
- The form supports:
  - company, role, salary, location, posted time, tags, and logo selection.
  - preset company logo options plus a custom logo URL.
- Jobs are displayed using `Card.jsx` which includes save/delete/apply actions and fallback logo handling.
- Search, tabs, and infinite scrolling are implemented in `App.jsx`.
- External jobs are merged with manual jobs on page 1, while later pages only load external listings.

## Setup and Run

### Prerequisites

- Node.js 18+ or compatible.
- MySQL server installed and running.

### Backend

1. Open a terminal and go to `backend/`.
2. Run `npm install` & open `Xampp` Server.
3. Create a `.env` file in `backend/` with values like:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_PORT=3306
DB_NAME=jobs_db
PORT=5000
```

4. Start the backend:

```bash
npm run dev
```

### Frontend

1. Open a terminal and go to `react/`.
2. Run `npm install`.
3. Start the frontend:

```bash
npm run dev
```

4. Open the local Vite URL shown in the terminal.

## Running on Another Device

To set up this project on another machine or device:

1. Clone the repository on the new device.
2. Install Node.js and MySQL.
3. In `backend/`, run `npm install` and copy the `.env` values.
4. In `react/`, run `npm install`.
5. Ensure the backend is reachable from the new device.
   - If the backend is on a different host, update the frontend `API_URL` in `src/App.jsx` to point to that host.
   - Example: `const API_URL = 'http://<backend-host>:5000/api/jobs'`.
6. Start the backend first, then start the frontend.

> Note: The backend uses CORS, so the frontend may connect from another device or browser without additional proxy configuration.

## Notes

- No existing `README.md` was present in the workspace, so this file documents the full project for both frontend and backend.
- If you want to deploy to another environment, ensure the backend host and MySQL credentials are reachable from that environment.
- `npm run dev` is the recommended development flow for both frontend and backend.
