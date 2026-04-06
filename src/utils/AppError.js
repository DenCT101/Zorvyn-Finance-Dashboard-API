// ============================================
// CUSTOM ERROR CLASS — AppError
// ============================================
// WHY do we need this?
// 
// JavaScript's built-in Error class only gives you a message.
// In a backend, you also need:
//   - An HTTP status code (400, 401, 403, 404, 500...)
//   - A flag to distinguish "expected" errors from bugs
//
// USAGE:
//   throw new AppError('User not found', 404);
//   throw new AppError('You do not have permission', 403);
//
// The global error handler in app.js will catch these and
// send the right HTTP response automatically.
// ============================================

class AppError extends Error {
  constructor(message, statusCode) {
    super(message);

    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';

    // "Operational" means this is an expected error we threw on
    // purpose (bad input, not found, etc.) — NOT a programming bug.
    this.isOperational = true;

    // Captures the stack trace but excludes this constructor
    // from it, so the trace points to where the error was thrown.
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
