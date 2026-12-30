# Full Stack Open Part 5

Exercises 5.1-5.23: blog list frontend with login, component tests and
Playwright end-to-end tests.

## Structure

- `bloglist-frontend/` - Vite React frontend (5.1-5.16)
  - login form, token stored in localStorage, logout
  - blog creation with a togglable form and notifications
  - like and remove (creator only) buttons, blogs sorted by likes
  - Vitest + React Testing Library component tests
  - ESLint flat config with the course stylistic rules (5.17)
- `bloglist-e2e/` - Playwright end-to-end tests (5.17-5.23)
  - login form, login success/failure
  - create, like and delete a blog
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
