# Phonebook frontend — Full Stack Open Part 3

Copy of the Part 2 phonebook frontend, updated for Part 3:

- 3.11: the service uses the relative base URL `/api/persons`, so the
  Express backend serves both the API and this frontend. In development
  Vite proxies `/api` to `http://localhost:3001`.
- 3.20: backend validation errors (e.g. name too short, invalid number
  format) are shown in the red error notification.

## Running

Development: start the backend first (`cd ../phonebook-backend && npm run dev`),
then `npm install && npm run dev` here.

Production build for the backend:
`npm run build`, then copy `dist/` into `../phonebook-backend/dist`
(PowerShell: `Copy-Item -Recurse -Force .\dist ..\phonebook-backend\dist`).
`dist/` is gitignored to keep the repo clean.
