# Bloglist Backend — Full Stack Open Part 4

Blog list backend with user administration and token authentication
(exercises 4.1–4.23).

## Structure

- `app.js` — Express app, MongoDB connection, middleware, routers
- `index.js` — starts the server
- `controllers/blogs.js` — blog CRUD; creating and deleting require a token,
  only the creator can delete
- `controllers/users.js` — user creation (bcrypt password hashing,
  username/password validation) and listing with populated blogs
- `controllers/login.js` — login, returns a signed JWT
- `models/blog.js`, `models/user.js` — Mongoose models with `id` transform
- `utils/list_helper.js` — dummy, totalLikes, favoriteBlog, mostBlogs, mostLikes
- `utils/middleware.js` — request logger, token/user extractors, error handler
- `tests/` — node:test + supertest suites (list_helper, blog API, user API)

## Run

Copy `.env.example` to `.env` and fill in your MongoDB Atlas connection
strings and a JWT `SECRET`, then:

```powershell
npm install
npm run dev
```

The server runs on port 3003 by default.

## Test

```powershell
npm test
```

Tests run against `TEST_MONGODB_URI` (a separate test database) with
`NODE_ENV=test`.

## Lint

```powershell
npm run lint
```
