# MERN Sample Projects

Four Node.js / Express / MongoDB backend projects that I built while learning server-side JavaScript. Each one builds on the previous one, going from a basic CRUD API to an authenticated multi-user REST API.

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white)

## Projects

| # | Project | What it teaches | Stack |
| - | ------- | --------------- | ----- |
| 01 | [Task Manager API](01-task-manager) | REST CRUD, routes/controllers/models structure, PUT vs PATCH, async wrapper, custom errors | Express, Mongoose |
| 02 | [Store API](02-store-api) | Advanced queries: filtering, regex search, numeric filters, sorting, field selection, pagination, seeding | Express, Mongoose, express-async-errors |
| 03 | [JWT Basics](03-jwt-basics) | Signing and verifying JWTs, Bearer tokens, auth middleware, error classes, small browser client | Express, jsonwebtoken |
| 04 | [Jobs API](04-jobs-api) | Register/login with bcrypt, JWT schema methods, protected routes, per-user CRUD, Mongoose error handling | Express, Mongoose, bcryptjs, jsonwebtoken |

Each folder is an independent npm project with its own README, API table and `.env.example`.

## Quick start (clone and run)

**Prerequisites**

- [Node.js](https://nodejs.org/) 18 or newer (`engines` in every `package.json`; tested with Node 24 / npm 11)
- For projects 01, 02 and 04: a MongoDB database - **required**. Use a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) or a local [MongoDB Community Server](https://www.mongodb.com/try/download/community). Project 03 needs no database.

```bash
git clone https://github.com/NAVEEN04MKUMAR/MERN-Sample-Projects.git
cd MERN-Sample-Projects
```

Each project is installed and run on its own. Start with **03-jwt-basics**, which runs without a database:

```bash
cd 03-jwt-basics
npm install
cp .env.example .env          # macOS / Linux / Git Bash
```

```powershell
Copy-Item .env.example .env   # Windows PowerShell
```

Set `JWT_SECRET` in `.env` to any long random string (for example the output of `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`), then:

```bash
npm start
```

The console prints `Server is listening on port 5000...`. Open `http://localhost:5000` for the small browser client, or use curl:

```bash
curl -X POST -H "Content-Type: application/json" -d '{"username":"john","password":"secret"}' http://localhost:5000/api/v1/login
# {"msg":"user created","token":"<jwt>"}
curl -H "Authorization: Bearer <jwt>" http://localhost:5000/api/v1/dashboard
# {"msg":"Hello, john","secret":"Here is your authorized data, your lucky number is ..."}
```

The other three projects follow the same steps, but need `MONGO_URI` in `.env`:

| Project | Folder | `.env` values to fill | Default port | Extra step |
| --- | --- | --- | --- | --- |
| 01 Task Manager | `01-task-manager` | `MONGO_URI` | 3000 | - |
| 02 Store API | `02-store-api` | `MONGO_URI` | 3000 | `npm run populate` seeds the products from `products.json` |
| 03 JWT Basics | `03-jwt-basics` | `JWT_SECRET` (`JWT_LIFETIME` optional, default `1d`) | 5000 | - |
| 04 Jobs API | `04-jobs-api` | `MONGO_URI`, `JWT_SECRET` (`JWT_LIFETIME` optional) | 5000 | Register with `POST /api/v1/auth/register`, then send the returned token as `Authorization: Bearer <token>` to `/api/v1/jobs` |

`MONGO_URI` examples: Atlas `mongodb+srv://<user>:<password>@<cluster>/task-manager` (Database → Connect → Drivers), local `mongodb://127.0.0.1:27017/task-manager`. Use a different database name per project.

Projects 01 and 02 share port 3000, and 03 and 04 share port 5000, so run only one of each pair at a time (or set `PORT` in `.env`).

**Troubleshooting**

- `Missing MONGO_URI environment variable. Copy .env.example to .env and set it.` (01, 02), `Missing JWT_SECRET environment variable...` (03) or `Missing environment variable(s): MONGO_URI, JWT_SECRET...` (04) - create `.env` in that project's folder, not in the repository root.
- `Failed to start server: Invalid scheme, expected connection string to start with "mongodb://" or "mongodb+srv://"` - `MONGO_URI` still holds the `your-mongodb-uri` placeholder.
- `Failed to start server: connect ECONNREFUSED 127.0.0.1:27017` - no local MongoDB is running; start `mongod` or use an Atlas URI (and allow your IP under Atlas Network Access).
- `Error: listen EADDRINUSE` - another project or app already uses the port; stop it or change `PORT`.

See [Running a project](#running-a-project) and each project's README for the full API.

## Repository structure

```
MERN-Sample-Projects/
├── 01-task-manager/
├── 02-store-api/
├── 03-jwt-basics/
└── 04-jobs-api/
```

Every project follows the same layout: `app.js` (entry point), `routes/`, `controllers/`, `models/`, `middleware/`, `errors/`, `db/connect.js`.

## Running a project

Prerequisites: Node.js 18+ and a MongoDB database (local `mongod` or MongoDB Atlas). Project 03 does not need a database.

```bash
cd 01-task-manager        # or any other project folder
npm install
cp .env.example .env      # fill in MONGO_URI / JWT_SECRET as listed in the file
npm start                 # npm run dev restarts on file changes
```

If a required environment variable is missing, the server exits with a message naming it.

| Variable | Used by | Description |
| -------- | ------- | ----------- |
| `MONGO_URI` | 01, 02, 04 | MongoDB connection string |
| `JWT_SECRET` | 03, 04 | Secret used to sign tokens |
| `JWT_LIFETIME` | 03, 04 | Token lifetime such as `1d` |
| `PORT` | all | Port to listen on (3000 for 01-02, 5000 for 03-04 by default) |

## What I learned

- **Express structure:** separating routes, controllers, models and middleware so each file has one job.
- **MongoDB with Mongoose:** schemas, validation, CRUD, and building queries from request parameters.
- **Error handling:** async wrappers / `express-async-errors`, custom error classes and a single error middleware that always sends one response with the right status code.
- **Authentication:** hashing passwords with bcrypt, issuing and verifying JWTs, and protecting routes with middleware.
- **Configuration and security hygiene:** keeping secrets in environment variables and out of Git.

## Optimization ideas

**Performance**
- 01 Task Manager: `GET /api/v1/tasks` returns every task with `Task.find({})`; add `limit` / `page` pagination like 02 already does.
- 02 Store API: add indexes on the fields it filters and sorts by (`featured`, `company`, `price`, `rating`, `createdAt`), and use `.lean()` for these read-only list queries. The case-insensitive `name` regex cannot use a normal index; a MongoDB text index would scale better for search.
- 04 Jobs API: every list query filters by `createdBy` and sorts by `createdAt`, so a compound index `{ createdBy: 1, createdAt: 1 }` on the Job model fits it exactly.

**Security**
- Add `helmet`, `cors` with an explicit origin list, and `express-rate-limit` on `/api/v1/auth/*` (04) and `/api/v1/login` (03).
- Validate request bodies with a schema library (joi or zod) before they reach Mongoose, and cap body size with `express.json({ limit })`.
- 03's browser client stores the token in `localStorage`; compare that with an httpOnly cookie as a follow-up exercise.

**Code quality**
- The four projects repeat the same `not-found`, `error-handler` and custom error classes; a shared module (or npm workspaces at the root) would remove the copies.
- Jest + Supertest tests per project using `mongodb-memory-server`, so the tests do not need Atlas.

**DevOps**
- A root `docker-compose.yml` with one `mongo` service and the four APIs on different ports, plus a GitHub Actions workflow that runs `npm ci` and the tests for each folder in a matrix.

## Possible improvements

- Automated tests (e.g. Jest + Supertest with an in-memory MongoDB)
- Security middleware (helmet, CORS, rate limiting) and input validation library
- OpenAPI / Swagger documentation for the Jobs API
- A React front end for the Jobs API to complete the MERN stack
