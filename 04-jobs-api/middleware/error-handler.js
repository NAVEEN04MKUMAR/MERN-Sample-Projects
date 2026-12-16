const { StatusCodes } = require('http-status-codes');
const { CustomAPIError } = require('../errors');

// eslint-disable-next-line no-unused-vars
const errorHandlerMiddleware = (err, req, res, next) => {
  if (err instanceof CustomAPIError) {
    return res.status(err.statusCode).json({ msg: err.message });
  }

  // Mongoose validation errors (missing / invalid fields)
  if (err.name === 'ValidationError') {
    const msg = Object.values(err.errors)
      .map((item) => item.message)
      .join(', ');
    return res.status(StatusCodes.BAD_REQUEST).json({ msg });
  }

  // Duplicate key, e.g. email already registered
  if (err.code === 11000) {
    const fields = Object.keys(err.keyValue || {}).join(', ');
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: `Duplicate value entered for ${fields} field, please choose another value` });
  }

  // Malformed ObjectId in the URL
  if (err.name === 'CastError') {
    return res.status(StatusCodes.NOT_FOUND).json({ msg: `No item found with id: ${err.value}` });
  }

  console.error(err);
  return res
    .status(StatusCodes.INTERNAL_SERVER_ERROR)
    .json({ msg: 'Something went wrong, please try again later' });
};

module.exports = errorHandlerMiddleware;
