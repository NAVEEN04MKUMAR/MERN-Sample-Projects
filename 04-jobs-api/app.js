require('dotenv').config();
require('express-async-errors');

const express = require('express');

const connectDB = require('./db/connect');
const authenticateUser = require('./middleware/authentication');

// routers
const authRouter = require('./routes/auth');
const jobsRouter = require('./routes/jobs');

// error handlers
const notFoundMiddleware = require('./middleware/not-found');
const errorHandlerMiddleware = require('./middleware/error-handler');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Jobs API');
});

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/jobs', authenticateUser, jobsRouter);

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 5000;

const requiredEnv = ['MONGO_URI', 'JWT_SECRET'];

const start = async () => {
  const missing = requiredEnv.filter((name) => !process.env[name]);
  if (missing.length) {
    console.error(
      `Missing environment variable(s): ${missing.join(', ')}. Copy .env.example to .env and set them.`
    );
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
