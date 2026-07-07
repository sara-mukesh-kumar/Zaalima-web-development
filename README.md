# AI-Powered Applicant Tracking System (ATS)

Comprehensive Applicant Tracking System enhanced with AI-driven scoring and recruitment features. This repository contains a full-stack application with a Node.js/Express backend and a Vite + React frontend.

## Key Features

- AI candidate scoring and ranking
- Applicant dashboard, job listings, and application tracking
- Recruiter/admin interfaces for user & job management
- File uploads and document vault for applicants
- Audit logging and broadcast/communication features

## Repository Structure

- `BackEnd/` — Node.js backend (API, models, routes, middleware)
  - `index.js` — application entry
  - `routes/` — API route modules (auth, jobs, applicants, recruiters, admin)
  - `models/` — Mongoose/ORM models (user, job, application, AuditLog, etc.)
  - `middleware/` — auth and other middlewares
  - `uploads/` — file upload storage
  - `utils/` — backend utility helpers (e.g., `aiScoring.js`, `fileUpload.js`)

- `FrontEnd/` — React + Vite frontend
  - `src/` — React source files
  - `src/components/` — UI components for Applicant, Recruiter, Admin, Auth, Public
  - `src/services/api.js` — API client for backend requests

- Project root files
  - `package.json` — root project metadata and scripts
  - `INTEGRATION_GUIDE.md`, `QUICK_REFERENCE.md`, `SETUP_COMPLETE.md`, etc. — documentation and guides

## Quick Start

Prerequisites:

- Node.js (16+ recommended)
- npm or yarn
- MongoDB (local or hosted) or other configured DB used by the backend

Local development (two terminals):

Backend
```bash
cd BackEnd
npm install
# start backend (common scripts: dev or start). If `dev` exists, use it:
npm run dev
# or
npm start
```

Frontend
```bash
cd FrontEnd
npm install
npm run dev
```

Open the frontend URL shown by Vite (usually http://localhost:5173) and ensure the backend API is running on its configured port.

## Environment Variables

Create a `.env` (or similar) file in `BackEnd/` with the following common variables (example):

```
PORT=4000
MONGO_URI=mongodb://localhost:27017/ats-db
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
UPLOADS_DIR=uploads
```

Adjust variable names based on the backend implementation if different.

## Running Tests

If tests are provided, run them in each package (root, backend, frontend) with:

```bash
cd BackEnd
npm test

cd ../FrontEnd
npm test
```

If no test script exists, please check relevant `package.json` files and the `TESTING_CHECKLIST.md` for guidance.

## Development Notes

- Backend uses express-style routes found in `BackEnd/routes/` and models in `BackEnd/models/`.
- AI scoring logic is in `BackEnd/utils/aiScoring.js` and may call external AI services; check `AiConfig.js` for configuration.
- Frontend components live in `FrontEnd/src/components/` and are grouped by area (Applicant, Recruiter, Admin, Auth, Public).
- API client is `FrontEnd/src/services/api.js` — update base URLs or proxies there during development.

## Deployment

- Prepare environment variables on the host (PORT, MONGO_URI, JWT_SECRET, etc.).
- Build the frontend (`cd FrontEnd && npm run build`) and serve through a static host or reverse-proxy to the backend.
- Start the backend with a process manager (PM2, systemd) in production mode.

## Troubleshooting

- If `npm run dev` fails in `BackEnd/`, check logs printed to the terminal and ensure the environment variables are set and MongoDB is running.
- Check `BackEnd/uploads/` permissions if file uploads fail.

## Contributing

Contributions are welcome. Please fork the repository, create feature branches, and open pull requests with clear descriptions. Run linters and tests before submitting.

## Documentation

See the provided docs at repository root for detailed guides:

- `INTEGRATION_GUIDE.md`
- `QUICK_REFERENCE.md`
- `TESTING_CHECKLIST.md`
- `BackEnd/README.md` (if present)

## Contact

For questions, open an issue or contact the maintainer(s) listed in `package.json`.

