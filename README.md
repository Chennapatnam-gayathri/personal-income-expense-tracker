<<<<<<< HEAD
# Personal Income & Expense Tracker

A full-stack MERN application for recording personal income and expenses, reviewing financial trends, and tracking monthly savings goals.

## Problem and Solution

People often record income and spending in separate notes or spreadsheets, making it difficult to understand monthly savings and spending patterns. Finova provides one authenticated workspace for recording income and expenses, organizing categories, reviewing transactions and reports, and setting monthly savings targets.

The application does not include income-tax calculations or tax filing features.

## Submission Repository

- GitHub repository: https://github.com/Chennapatnam-gayathri/personal-income-expense-tracker
- Application: https://github.com/Chennapatnam-gayathri/personal-income-expense-tracker

Replace the application URL above with the deployed application URL if a public deployment is available.

## Main User Workflows

1. Register or sign in to an account.
2. Add, edit, search, filter, and delete expense records.
3. Add, edit, search, and delete income records.
4. Create custom categories and use them in transactions.
5. Review dashboard totals, trends, category spending, and recent activity.
6. Review combined transactions and filter them by type/search text.
7. Generate monthly and yearly reports.
8. Set a monthly savings target and review progress.

## Features

- JWT registration, login, logout, and protected routes
- Income and expense CRUD with search and filters
- Combined transaction history
- Dynamic dashboard with live MongoDB totals and charts
- Monthly and yearly reports
- Category-wise spending analysis
- Monthly savings targets and progress
- Custom income and expense categories
- Responsive desktop and mobile interface

## Technology Stack

- React 19, React Router, Axios, Recharts, Lucide icons
- Node.js, Express 5
- MongoDB, Mongoose
- JWT and bcryptjs
- Vite and regular CSS

## Architecture

```text
backend/
  config/             Database connection
  models/             Mongoose schemas
  controllers/        REST business logic
  routes/             Express route definitions
  middleware/         JWT and centralized errors
  utils/              Calculation helpers
frontend/
  src/components/     Reusable UI components
  src/pages/          Application screens
  src/services/       Axios API services
  src/context/        Authentication state
  src/hooks/          React hooks
  src/utils/          Formatting helpers
```

## Database Models

- `User`: name, unique normalized email, hashed password, timestamps
- `Expense`: user reference, title, category, positive amount, date, payment method, description
- `Income`: user reference, title, source, positive amount, date, description
- `Category`: user reference, name, expense/income type, timestamps
- `SavingsGoal`: user reference, target amount, month, year, timestamps

## API Overview

All finance and profile endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login and receive JWT |
| GET | `/api/auth/me` | Get current user |
| GET/POST | `/api/expenses` | List/create expenses |
| GET/PUT/DELETE | `/api/expenses/:id` | Read/update/delete expense |
| GET/POST | `/api/income` | List/create income |
| GET/PUT/DELETE | `/api/income/:id` | Read/update/delete income |
| GET | `/api/transactions` | Combined searchable transaction history |
| GET | `/api/dashboard` | Dashboard totals, trends, categories, and recent records |
| GET | `/api/reports/monthly?month=1&year=2026` | Monthly report |
| GET | `/api/reports/yearly?year=2026` | Yearly report |
| GET/POST | `/api/categories` | List/create categories |
| PUT/DELETE | `/api/categories/:id` | Update/delete custom category |
| GET/POST | `/api/savings-goals` | List/create savings goals |
| PUT/DELETE | `/api/savings-goals/:id` | Update/delete savings goal |

## Installation

Prerequisites: Node.js 20+, npm, and MongoDB.

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run dev
```

In a second terminal:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Open `http://localhost:5173`. The API runs at `http://localhost:5000`.

## MongoDB Configuration

Set `MONGO_URI` in `backend/.env` to a local or hosted MongoDB connection string. The example uses `mongodb://127.0.0.1:27017/personal-finance`.

For this workspace, `USE_MEMORY_DB=true` starts an ephemeral MongoDB instance automatically when no local MongoDB executable is installed. Set it to `false` and provide `MONGO_URI` for persistent local or hosted MongoDB storage.

## Environment Variables

Backend:

- `PORT`: Express port
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Long random signing secret
- `CLIENT_URL`: Allowed frontend origin

Frontend:

- `VITE_API_URL`: API base URL, normally `http://localhost:5000/api`

Never commit `.env` files or secrets.

## Verification Status

Executed in this workspace:

- Backend dependency installation completed.
- Backend JavaScript syntax checks completed without output or errors.
- Frontend dependency installation completed without npm vulnerabilities.
- `npm run build` completed successfully; Vite reported only a bundle-size advisory.
- MongoDB runtime availability and live API workflows require a MongoDB server and environment secrets in the user's machine.

## Testing Checklist

Test after starting MongoDB and both applications:

1. Register a new user and confirm duplicate email rejection.
2. Login, logout, and access `/dashboard` only with a valid JWT.
3. Create, edit, search, filter, and delete expenses.
4. Create, edit, search, and delete income.
5. Verify combined transaction search and type filtering.
6. Confirm monthly/yearly reports change with selected periods.
7. Set a savings goal and verify progress against monthly income minus expenses.
8. Confirm two users cannot read or modify one another's records.

## Submission Readiness

The application is technically implemented, but the following evidence must be completed before submission:

- [ ] Replace all Code0 activity placeholders with genuine 3–5 activity records.
- [ ] Add screenshots or a short demonstration under `screenshots/` or `demo/`.
- [ ] Add public repository and demonstration links to the submission email.
- [ ] Run the final build and major workflow checks against the exact submitted code.
- [ ] Confirm no `.env`, credentials, API keys, or personal financial data are committed.

## Code0 AI Development Experience

Code0, also written CodeZero, is an AI engineering workspace inside VS Code. It indexes repositories into a system-wide graph, provides Git context for the local checkout, and gives coding agents repository context that may otherwise be unavailable when a relevant repository is not checked out locally.

Code0 is designed around a context-first workflow:

1. Understand the codebase.
2. Plan the requested change.
3. Approve the change.
4. Let the coding agent implement it with repository context.

According to the provided Code0 description, indexing, Git operations, and agent turns run locally, and source files do not leave the user's machine.

Code0 was required by the assessment. The available repository/session evidence does not verify that Code0 was installed or used for the implementation, so this README does not claim specific Code0 assistance without supporting activity records.

Before submission, replace the placeholders below with real Code0 activity details. For each entry, preserve the original task/prompt, explain how Code0 helped, list the independent checks performed, and describe the final result.

| No. | Development task | How Code0 helped | Independent verification | Final outcome |
| --- | --- | --- | --- | --- |
| 1 | [Add the genuine Code0 task or prompt] | [Describe Code0's specific assistance] | [Add build, test, browser, or API evidence] | [Describe the verified outcome] |
| 2 | [Add the genuine Code0 task or prompt] | [Describe Code0's specific assistance] | [Add build, test, browser, or API evidence] | [Describe the verified outcome] |
| 3 | [Add the genuine Code0 task or prompt] | [Describe Code0's specific assistance] | [Add build, test, browser, or API evidence] | [Describe the verified outcome] |
| 4 | [Optional fifth genuine task] | [Describe Code0's specific assistance] | [Add build, test, browser, or API evidence] | [Describe the verified outcome] |

Recommended examples, only if genuinely performed with Code0:

- Understanding and documenting the existing application structure.
- Developing or refactoring a React component or page.
- Creating or debugging an Express route/controller.
- Integrating or correcting a Mongoose model or MongoDB query.
- Reproducing and fixing an update/delete API or frontend issue.
- Improving validation, error handling, or testing workflow.

## Screenshots and Demonstration

Final submission evidence should be placed in a `screenshots/` folder and linked here. Suggested captures:

1. Registration and login flow.
2. Dashboard with populated income and expense data.
3. Expense create/edit/delete flow.
4. Income create/edit/delete flow.
5. Monthly or yearly report.
6. Savings goal progress.

A short screen recording can also be linked here:

- [Application screenshots](./screenshots/)
- [Short application demonstration](./demo/finova-demo.mp4)

Replace the demonstration link with the final public/demo link before submission. Do not commit private credentials or personal financial data in screenshots or recordings.

## Known Limitations

- MongoDB must be running or supplied through Atlas before live API workflows can execute.
- Profile currently displays account information and logout; editing profile is not requested by the core API specification.
- Savings goal progress is derived from the selected month's transaction dates.

## Future Enhancements

- Password reset and email verification
- Recurring income and expenses
- CSV/PDF export
- Budget alerts and account balances
- Automated test suite and CI workflow
