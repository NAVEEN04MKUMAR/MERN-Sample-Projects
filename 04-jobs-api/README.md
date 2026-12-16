# 04 - Jobs API

A REST API for tracking job applications. Users register and log in, receive a JWT, and can then create, read, update and delete only their own jobs.

## Features

- User registration and login with passwords hashed by bcrypt (Mongoose pre-save hook)
- JWT creation and password comparison as Mongoose schema methods
- Authentication middleware protecting every `/api/v1/jobs` route
- Job CRUD scoped to the logged-in user (`createdBy`)
- Central error handler for custom errors, validation errors, duplicate emails and invalid ids

## Tech stack

Node.js, Express 4, MongoDB, Mongoose 7, bcryptjs, jsonwebtoken, http-status-codes, express-async-errors, dotenv

## Project structure

```
04-jobs-api/
├── app.js                      # Express app, routes, server start
├── controllers/
│   ├── auth.js                 # register, login
│   └── jobs.js                 # job CRUD
├── db/connect.js               # Mongoose connection
├── errors/                     # CustomAPIError, BadRequest, Unauthenticated, NotFound
├── middleware/
│   ├── authentication.js       # verifies the Bearer token, sets req.user
│   ├── error-handler.js
│   └── not-found.js
├── models/
│   ├── user.js                 # User schema, hashing, createJWT, comparePassword
│   └── job.js                  # Job schema
└── routes/                     # auth.js, jobs.js
```

## API

| Method | Path | Auth | Description |
| ------ | ---- | ---- | ----------- |
| POST | `/api/v1/auth/register` | No | `{ name, email, password }` -> `{ user, token }` |
| POST | `/api/v1/auth/login` | No | `{ email, password }` -> `{ user, token }` |
| GET | `/api/v1/jobs` | Bearer token | List the user's jobs |
| POST | `/api/v1/jobs` | Bearer token | Create a job `{ company, position, status? }` |
| GET | `/api/v1/jobs/:id` | Bearer token | Get one job |
| PATCH | `/api/v1/jobs/:id` | Bearer token | Update `company`, `position` or `status` |
| DELETE | `/api/v1/jobs/:id` | Bearer token | Delete a job |

`status` is one of `pending` (default), `interview`, `declined`.

## Getting started

```bash
cd 04-jobs-api
npm install
cp .env.example .env   # then fill in the values
npm start
```

| Variable | Description | Example |
| -------- | ----------- | ------- |
| `MONGO_URI` | MongoDB connection string | `your-mongodb-uri` |
| `JWT_SECRET` | Secret used to sign tokens | `your-jwt-secret` |
| `JWT_LIFETIME` | Token lifetime (default `30d`) | `30d` |
| `PORT` | Port to listen on (default 5000) | `5000` |

## What I learned

- Hashing passwords with bcryptjs in a Mongoose `pre('save')` hook
- Adding instance methods to a schema (`createJWT`, `comparePassword`)
- Referencing another model with `ObjectId` and scoping queries to the current user
- Turning Mongoose validation, duplicate-key and cast errors into clear 4xx responses

## Possible improvements

- Security middleware (helmet, CORS, rate limiting)
- API documentation (e.g. Swagger / OpenAPI)
- Automated tests with an in-memory MongoDB
