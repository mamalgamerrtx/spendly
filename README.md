# Spendly

A personal expense tracker built with **Next.js 16 (App Router)** and **React 19**. Add, edit, delete and filter your spending, with a running total for whatever you're viewing.

I built Spendly as a practice project to learn full-stack Next.js: server components, route handlers, client-side forms, and the request/validation flow between them.

## Features

- **Track expenses.** Each expense has a title, amount, category and date.
- **Add, edit and delete.** A single form component handles both creating and editing. Deleting asks for confirmation.
- **Filter by month and category.** Filters live in the URL (`/?month=2026-10&category=Food`), so any filtered view can be bookmarked or shared and survives a refresh.
- **Live totals.** The total updates to match the current filter, formatted as currency.
- **Validation on the server.** The API rejects bad input (missing title, non-positive amount, unknown category, missing date) and the form shows the error message it returns.
- **Loading and error states.** A loading indicator while data is fetched, and an error page with a retry button.
- **Custom design.** Hand-written CSS with design tokens, using the Plus Jakarta Sans font.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, with the React Compiler enabled |
| Styling | Plain CSS with custom properties (no CSS framework) |
| Data | JSON file on disk, read and written with Node's `fs/promises` |
| Code quality | ESLint (`eslint-config-next`) |

## What this project demonstrates

- **Server vs. client components.** Pages fetch data directly on the server. Only the parts that need interactivity (the form, filters and delete button) are client components marked `"use client"`.
- **A REST-style API with route handlers.** `GET` and `POST` on `/api/expenses`, and `PATCH` and `DELETE` on `/api/expenses/[id]`, with correct status codes (`201`, `400`, `404`).
- **Async `params` and `searchParams`**, following the current Next.js API.
- **Keeping server code on the server.** The data layer imports `server-only`, so it can never be bundled into the browser by mistake.
- **Reusable components.** `ExpenseForm` switches between create and edit mode based on whether it receives an existing expense.
- **Shared validation.** One `validateExpense` function guards both the create and update endpoints.
- **Refreshing server data after changes.** Uses `router.refresh()` so the list updates without a full page reload.

## Getting started

You need Node.js 20.9 or later.

```bash
git clone https://github.com/mamalgamerrtx/spendly.git
cd spendly
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). The app comes with sample expenses in `data/expenses.json`.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Check the code with ESLint |

## Project structure

```
app/
  page.js                  Expense list with filters and total
  expenses/new/page.js     Add expense
  expenses/[id]/edit/      Edit expense
  api/expenses/route.js    GET all, POST new
  api/expenses/[id]/       PATCH and DELETE one expense
  loading.js, error.js     Loading and error states
components/
  ExpenseForm.js           Shared create/edit form
  filters.js               Month and category filters
  DeleteButton.js          Delete with confirmation
lib/
  expenses.js              Data access (read and write the JSON file)
  validate.js              Input validation
  categories.js            List of categories
  helpers.js               Money and month formatting, totals
data/
  expenses.json            Sample data
```

## API

| Method | Endpoint | Body | Response |
|---|---|---|---|
| `GET` | `/api/expenses` | none | All expenses |
| `POST` | `/api/expenses` | `{ title, amount, category, date }` | `201` with the new expense, or `400` with `{ error }` |
| `PATCH` | `/api/expenses/:id` | `{ title, amount, category, date }` | The updated expense, `400` or `404` |
| `DELETE` | `/api/expenses/:id` | none | `{ success: true }` or `404` |

## Limitations

- **Storage is a local JSON file.** That keeps the project simple, but it isn't suitable for multiple users, and it won't persist on serverless hosts such as Vercel, whose file system is read-only.
- **No user accounts.** Everyone using the app shares the same data.
- **No automated tests yet.**

## What's next

- [ ] Reports page with spending by category
- [ ] Monthly budgets per category with progress bars (styles and sample data are already in place)
- [ ] Move storage to a real database, such as SQLite or Postgres
- [ ] Unit tests for validation and helpers
- [ ] Deploy a live demo

## Author

Built by [@mamalgamerrtx](https://github.com/mamalgamerrtx) as a learning project.
