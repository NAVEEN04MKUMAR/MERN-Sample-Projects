const { CustomAPIError } = require('../errors/custom-error');

// eslint-disable-next-line no-unused-vars
const errorHandlerMiddleware = (err, req, res, next) => {
  if (err instanceof CustomAPIError) {
    return res.status(err.statusCode).json({ msg: err.message });
  }
  if (err.name === 'ValidationError') {
    const msg = Object.values(err.errors)
      .map((item) => item.message)
      .join(', ');
    return res.status(400).json({ msg });
  }
  if (err.name === 'CastError') {
    return res.status(404).json({ msg: `No task with id: ${err.value}` });
  }
  console.error(err);
  return res.status(500).json({ msg: 'Something went wrong, please try again later' });
};

module.exports = errorHandlerMiddleware;
