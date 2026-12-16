# 03 - JWT Basics

A small Express app that shows how JSON Web Tokens work: a login route issues a signed token and a protected dashboard route only answers when a valid `Authorization: Bearer <token>` header is sent. A plain HTML/JS page in `public/` lets you try it in the browser.

> This is a learning demo: there is no user database, so any username/password pair receives a token. Project 04 adds real users with hashed passwords.

## Features

- `POST /api/v1/login` validates input and returns a signed JWT
- `GET /api/v1/dashboard` is protected by an authentication middleware
- Custom error classes (`BadRequestError`, `UnauthenticatedError`) with HTTP status codes
- Browser client that stores the token in `localStorage` and calls the protected route

## Tech stack

Node.js, Express 4, jsonwebtoken, http-status-codes, express-async-errors, dotenv, vanilla JS + axios (CDN) for the client

## Project structure

```
03-jwt-basics/
├── app.js                  # Express app, static files, server start
├── controllers/main.js     # login and dashboard handlers
├── errors/                 # CustomAPIError, BadRequestError, UnauthenticatedError
├── middleware/
│   ├── auth.js             # verifies the Bearer token, sets req.user
│   ├── error-handler.js
│   └── not-found.js
├── public/                 # index.html, browser-app.js, styles.css
└── routes/main.js
```

## API

| Method | Path | Auth | Description |
| ------ | ---- | ---- | ----------- |
| POST | `/api/v1/login` | No | `{ "username", "password" }` -> `{ msg, token }` |
| GET | `/api/v1/dashboard` | Bearer token | Greets the user and returns a random lucky number |

## Getting started

```bash
cd 03-jwt-basics
npm install
cp .env.example .env   # then set JWT_SECRET
npm start
```

Open http://localhost:5000 to use the browser client.

| Variable | Description | Example |
| -------- | ----------- | ------- |
| `JWT_SECRET` | Secret used to sign tokens | `your-jwt-secret` |
| `JWT_LIFETIME` | Token lifetime (default `1d`) | `1d` |
| `PORT` | Port to listen on (default 5000) | `5000` |

## What I learned

- How a JWT is signed (`jwt.sign`) and verified (`jwt.verify`) and what goes in the payload
- Sending tokens in the `Authorization: Bearer` header
- Writing an authentication middleware that attaches `req.user` for later handlers
- Organising errors as classes with status codes and handling them in one place
