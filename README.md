# SpendSmart

SpendSmart is an expense-tracking web application with a React + Vite frontend and a Node.js + Express + MySQL backend. Users can sign up and log in, add and view expenses, manage a budget, and view summaries/charts.

## Project structure

- `frontend/` — React application (Vite)
- `backend/` — Express API and MySQL connection

## Run locally

### Backend
1. Create a MySQL database named `spendsmart` and create the tables expected by the API (`users`, `expenses`, and `budgets`). A SQL schema was not included in the supplied project archive.
2. In `backend/`, install dependencies with `npm install`.
3. Copy `.env.example` to `.env` and enter your own database credentials and a long random `JWT_SECRET`.
4. Run `npm start`. The API listens on port 5000.

### Frontend
1. In `frontend/`, run `npm install`.
2. Copy `.env.example` to `.env` (change `VITE_API_URL` if your API is not running at localhost:5000).
3. Run `npm run dev`.

## Deployment note

The frontend and backend must both be deployed, and the backend needs a reachable hosted MySQL database. Set `VITE_API_URL` to the deployed backend URL when building the frontend. Configure backend database values and `JWT_SECRET` as environment variables in the backend hosting service.

## Important security note

The original source archive contained hard-coded database and JWT secrets. Those literal values have been removed from this GitHub-ready copy and replaced with environment variables. The original authentication code also compares stored passwords as plain text; before using this application with real users, update signup/login to hash and verify passwords with bcrypt and add authentication/authorization checks to protected expense and budget routes.
