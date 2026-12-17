# Cambridge Accreditation — Task 3

Continuation of Task 2, using Angular 19 standalone components, TypeScript and CSS. Existing public pages and mock records are retained. Admin features use root-provided services, signals, computed public eligibility, and reactive forms. No backend, authentication, guards or persistence is included. Refreshing the browser resets the mock data.

## Run locally

Use Node.js 22 and npm. From this folder:

```bash
npm install
npm start
```

Open http://localhost:4200. To build, run `npm run build` (equivalent to `ng build`).

## Routes

- `/` — Home
- `/training-centers` — Public Training Centers
- `/trainers` — Public Trainers
- `/admin` — Admin Dashboard
- `/admin/centers` — Manage Training Centers
- `/admin/trainers` — Manage Trainers
- Other URLs — Not Found

Admin statistics count each record's own accreditation status. Public trainers must also belong to an active center. Withdrawal changes status to Inactive, retaining the record and relationships. Admin can reactivate records by editing their status.

See TESTING.md for the manual acceptance checklist and verification limitations.

## Task 4 — Training Center Portal
Run `npm install`, `npm start`, then open http://localhost:4200/center. Select a center to view its dashboard, students, courses and associated trainers. The selector is temporary, not authentication. All changes are in memory and reset on refresh. Admin cannot move a trainer to another center while courses reference that trainer; remove or reassign those courses first. Public and Admin routes remain available. Run `npm run build` (or `npx ng build`) to verify compilation.
