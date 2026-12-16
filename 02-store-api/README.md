# 02 - Store API

A read-only product catalogue API that focuses on querying MongoDB: filtering, searching, sorting, selecting fields, pagination and numeric filters, all driven by query-string parameters.

## Features

- Filter by `featured`, `company` and case-insensitive `name` search
- Numeric filters on `price` and `rating`, e.g. `numericFilters=price>40,rating>=4`
- Sorting by one or more fields, e.g. `sort=-price,name`
- Field selection, e.g. `fields=name,price`
- Pagination with `page` and `limit` (default 10, max 100)
- Seed script that loads `products.json` into the database
- Async errors handled with `express-async-errors`

## Tech stack

Node.js, Express 4, MongoDB, Mongoose 7, express-async-errors, dotenv

## Project structure

```
02-store-api/
├── app.js                    # Express app and server start
├── controllers/products.js   # query building (filters, sort, select, paging)
├── db/connect.js             # Mongoose connection
├── middleware/               # error handler, 404 handler
├── models/product.js         # Product schema
├── routes/products.js        # /api/v1/products routes
├── populate.js               # seeds the database from products.json
└── products.json             # sample products
```

## API

| Method | Path | Description |
| ------ | ---- | ----------- |
| GET | `/api/v1/products` | Products with query options (see below) |
| GET | `/api/v1/products/static` | Fixed example query (price > 10, sorted by name) |

Query parameters for `/api/v1/products`:

| Parameter | Example | Effect |
| --------- | ------- | ------ |
| `featured` | `true` | Only featured products |
| `company` | `Company A` | Exact company match |
| `name` | `prod` | Case-insensitive name search |
| `numericFilters` | `price>40,rating>=4` | Operators `>`, `>=`, `=`, `<`, `<=` on `price` and `rating` |
| `sort` | `-price,name` | Sort fields, `-` for descending (default `createdAt`) |
| `fields` | `name,price` | Only return these fields |
| `page` / `limit` | `2` / `5` | Pagination |

## Getting started

```bash
cd 02-store-api
npm install
cp .env.example .env   # then fill in the values
npm run populate       # optional: load sample products
npm start
```

| Variable | Description | Example |
| -------- | ----------- | ------- |
| `MONGO_URI` | MongoDB connection string | `your-mongodb-uri` |
| `PORT` | Port to listen on (default 3000) | `3000` |

## What I learned

- Building a Mongoose query step by step and awaiting it only at the end
- Translating query-string parameters into MongoDB filters (`$regex`, `$gt`, `$lte`, ...)
- Sorting, projection (`select`) and pagination with `skip` and `limit`
- Using `express-async-errors` instead of wrapping every handler
- Automating database seeding with a small script
