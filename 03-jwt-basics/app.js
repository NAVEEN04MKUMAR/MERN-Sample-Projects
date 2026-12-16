require('dotenv').config();
require('express-async-errors');

const express = require('express');

const mainRouter = require('./routes/main');
const notFound = require('./middleware/not-found');
const errorHandlerMiddleware = require('./middleware/error-handler');

const app = express();

app.use(express.static('./public'));
app.use(express.json());

app.use('/api/v1', mainRouter);

app.use(notFound);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 5000;

const start = () => {
  if (!process.env.JWT_SECRET) {
    console.error('Missing JWT_SECRET environment variable. Copy .env.example to .env and set it.');
    process.exit(1);
  }
  app.listen(port, () => console.log(`Server is listening on port ${port}...`));
};

start();
