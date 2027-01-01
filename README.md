<<<<<<< HEAD
# Personal Income & Expense Tracker

A full-stack MERN application for recording personal income and expenses, reviewing financial trends, and tracking monthly savings goals. It does not include income-tax calculations or tax filing features.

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

## Code0 AI Development Experience

The Code0 extension was requested for the assessment, but this workspace session did not independently verify or execute that extension. Therefore, this repository makes no claim that Code0 generated or tested project code. The implementation was created and independently reviewed through the VS Code workspace tools and executable build checks described above.

Actual prompts and verifiable outcomes can be added here only after an authenticated Code0 session is run and the developer preserves genuine activity notes.

## Screenshots and Demonstration

Add final screenshots to a `screenshots/` folder and replace this section with the image and demonstration video links before submitting.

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
