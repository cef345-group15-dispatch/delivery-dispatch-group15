class AppError extends Error {
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR') {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
  }
}

function mapSqliteError(err) {
  if (!err || !err.code) return null;

  if (err.code === 'SQLITE_CONSTRAINT_UNIQUE' || err.code === 'SQLITE_CONSTRAINT_PRIMARYKEY') {
    return new AppError('Resource already exists', 409, 'CONFLICT');
  }

  if (err.code === 'SQLITE_CONSTRAINT_FOREIGNKEY') {
    return new AppError('Referenced record does not exist', 400, 'INVALID_REFERENCE');
  }

  if (err.code === 'SQLITE_CONSTRAINT_CHECK') {
    return new AppError('Invalid field value or state transition', 400, 'VALIDATION_ERROR');
  }

  return null;
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const mapped = err.isOperational ? err : mapSqliteError(err);
  const statusCode = mapped ? mapped.statusCode : 500;
  const code = mapped ? mapped.code : 'INTERNAL_ERROR';
  const message = mapped ? mapped.message : 'Internal server error';

  if (!mapped) {
    console.error(err);
  }

  return res.status(statusCode).json({
    error: {
      code,
      message
    }
  });
}

module.exports = {
  AppError,
  mapSqliteError,
  errorHandler
};
