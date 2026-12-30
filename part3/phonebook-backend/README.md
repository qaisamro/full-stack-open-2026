# Phonebook backend — Full Stack Open Part 3 (exercises 3.1–3.22)

Node.js + Express + MongoDB (Mongoose) backend for the phonebook app,
serving the built frontend from `dist/` as static files.

## Exercises covered

- 3.1–3.6: REST API (`GET /api/persons`, `GET /api/persons/:id`,
  `DELETE`, `POST` with missing-field validation), `/info` page.
- 3.7–3.8: morgan logging, including the POST body via a custom token.
- 3.9: CORS enabled for the frontend in development.
- 3.10 / 3.21: deployed on Render (free tier), connected to MongoDB
  Atlas Cluster0. Live at https://phonebook-backend-50pq.onrender.com
- 3.11: frontend built into `dist/` and served by Express; the frontend
  uses the relative base URL `/api/persons`.
- 3.12: `mongo.js` command line tool (list / add persons).
- 3.13–3.18: all operations use MongoDB via Mongoose; connection string
  from the `MONGODB_URI` environment variable; malformatted ids and
  validation errors handled by the error handler middleware.
- 3.19–3.20: validation rules (name at least 3 characters; number of the
  form `XX-XXXXXXX` or `XXX-XXXXXXX`, at least 8 characters) and the
  frontend shows the backend validation error message.
- 3.22: ESLint configuration; `npm run lint` passes clean.

## Running locally

1. Create a free MongoDB Atlas cluster at https://www.mongodb.com/atlas,
   create a database user and allow your IP address.
2. Copy `.env.example` to `.env` and set `MONGODB_URI` to your Atlas
   connection string (never commit `.env`).
3. `npm install`
4. Build the frontend into this folder:
   `cd ../phonebook-frontend && npm install && npm run build`, then copy
   `../phonebook-frontend/dist` to `./dist` (on Windows PowerShell:
   `Copy-Item -Recurse -Force ..\phonebook-frontend\dist .\dist`).
   `dist/` is gitignored to keep the repo clean, so repeat this after
   frontend changes.
5. `npm run dev` (nodemon) or `npm start`. The app runs on
   http://localhost:3001 (or `$PORT`).

Without `MONGODB_URI` the server still starts and logs a clear warning;
`/info` works and input validation still rejects bad requests, but
database endpoints answer `503` until a real connection string is set.

`mongo.js` usage:
`node mongo.js <mongodb-uri>` lists persons;
`node mongo.js <mongodb-uri> "Ada Lovelace" 040-1234567` adds one.

## Deploying (exercises 3.10 / 3.21 — needs your own account)

Render (free tier):
1. Push this repo to GitHub.
2. On https://render.com create a new Web Service from the repo, root
   directory `part3/phonebook-backend`, build command
   `npm install && cd ../phonebook-frontend && npm install && npm run build && cp -r dist ../phonebook-backend/dist`,
   start command `npm start`.
3. Add the `MONGODB_URI` environment variable in Render's dashboard
   (and allow `0.0.0.0/0` in Atlas network access).
4. Deploy; Render provides `PORT` automatically.

Fly.io alternative: `fly launch` in this folder, set the secret with
`fly secrets set MONGODB_URI=...`, then `fly deploy`.
