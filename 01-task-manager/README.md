# 01 - Task Manager API

A REST API for creating, reading, updating and deleting tasks, built with Express and MongoDB (Mongoose). It was my first backend project and covers the basic Express + Mongoose workflow end to end.

## Features

- Full CRUD for tasks (`name`, `completed`)
- `PATCH` for partial updates and `PUT` for full replacement
- Schema validation (required, trimmed, max 20 characters)
- Async wrapper so every controller forwards errors to one error middleware
- Custom error class for 404s, plus handling for validation and invalid-id errors
- 404 handler for unknown routes

## Tech stack

Node.js, Express 4, MongoDB, Mongoose 7, dotenv

## Project structure

```
01-task-manager/
├── app.js                    # Express app, middleware, server start
├── controllers/task.js       # CRUD handlers
├── db/connect.js             # Mongoose connection
├── errors/custom-error.js    # CustomAPIError + createCustomError helper
├── middleware/
│   ├── async-wrapper.js      # try/catch wrapper for async handlers
│   ├── error-handler.js      # central error responses
│   └── not-found.js          # unknown routes
├── models/task.js            # Task schema
└── routes/task.js            # /api/v1/tasks routes
```

## API

| Method | Path | Description |
| ------ | ---- | ----------- |
| GET | `/api/v1/tasks` | List all tasks |
| POST | `/api/v1/tasks` | Create a task (`{ "name": "..." }`) |
| GET | `/api/v1/tasks/:id` | Get one task |
| PATCH | `/api/v1/tasks/:id` | Update the fields sent |
| PUT | `/api/v1/tasks/:id` | Replace the whole task |
| DELETE | `/api/v1/tasks/:id` | Delete a task |

Errors are returned as `{ "msg": "..." }` with a matching status code (400, 404, 500).

## Getting started

```bash
cd 01-task-manager
npm install
cp .env.example .env   # then fill in the values
npm start              # or: npm run dev (restarts on file changes)
```

| Variable | Description | Example |
| -------- | ----------- | ------- |
| `MONGO_URI` | MongoDB connection string | `your-mongodb-uri` |
| `PORT` | Port to listen on (default 3000) | `3000` |

## What I learned

- Splitting an Express app into routes, controllers, models and middleware
- REST conventions and the difference between `PUT` (replace) and `PATCH` (partial update)
- Connecting to MongoDB with Mongoose and defining schemas with validation
- Removing repeated try/catch blocks with an async wrapper and a central error handler
- Keeping configuration such as the port and database URI in environment variables
