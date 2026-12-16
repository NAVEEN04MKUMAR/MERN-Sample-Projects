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

## Possible improvements

- Automated tests (e.g. Jest + Supertest with an in-memory MongoDB)
- Security middleware (helmet, CORS, rate limiting) and input validation library
- OpenAPI / Swagger documentation for the Jobs API
- A React front end for the Jobs API to complete the MERN stack
