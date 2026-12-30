# Full Stack Open Part 5

Exercises 5.1-5.31: blog list frontend with login, component tests,
Playwright end-to-end tests, React Router views and MaterialUI styling.

## Structure

- `bloglist-frontend/` - Vite React frontend (5.1-5.16, 5.24-5.27, 5.29-5.31)
  - React Router: blog list at `/`, login at `/login`, single blog view
    at `/blogs/:id`, blog creation at `/create` (logged-in users, via the
    navigation bar); login, logout, creation and deletion redirect to `/`
  - only logged-in users can like a blog; only the creator can delete it
  - MaterialUI styling: forms, navigation bar (AppBar), notifications
    (Alert) and the single blog view (Card)
  - Vitest + React Testing Library component tests, including the single
    blog view tests for unauthenticated users, non-creators and the creator
  - ESLint flat config with the course stylistic rules (5.17)
- `bloglist-e2e/` - Playwright end-to-end tests (5.17-5.23, 5.28)
  - login success/failure, create, like and delete a blog
  - only the creator sees the delete button
  - blogs ordered by likes

The backend is the Part 4 app in `../part4/bloglist-backend`. In test mode
(`npm run start:test`) it exposes `POST /api/testing/reset` for the e2e tests.

## Run

Backend (port 3003):

```bash
cd ../part4/bloglist-backend
npm run start:test
```

Frontend (port 5173 by default, proxies `/api` to the backend; the e2e
config runs it on 5199):

```bash
cd bloglist-frontend
npm install
npm run dev
```

Unit tests and lint:

```bash
cd bloglist-frontend
npm test
npm run lint
```

End-to-end tests (starts the backend in test mode and the frontend itself):

```bash
cd bloglist-e2e
npm install
npx playwright install chromium
npm test
```
