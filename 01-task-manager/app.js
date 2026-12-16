require('dotenv').config();
const express = require('express');

const connectDB = require('./db/connect');
const tasks = require('./routes/task');
const notFound = require('./middleware/not-found');
const errorHandlerMiddleware = require('./middleware/error-handler');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Task Manager API - see /api/v1/tasks');
});

app.use('/api/v1/tasks', tasks);

app.use(notFound);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 3000;

const start = async () => {
  if (!process.env.MONGO_URI) {
    console.error('Missing MONGO_URI environment variable. Copy .env.example to .env and set it.');
    process.exit(1);
  }
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(port, () => console.log(`Server is listening on port ${port}...`));
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

start();
