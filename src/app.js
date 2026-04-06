// ============================================
// EXPRESS APP SETUP
// ============================================
// Configures the Express application, applies global middlewares,
// mounts route modules, and handles errors globally.
// ============================================

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const AppError = require('./utils/AppError');

const app = express();

// ─── GLOBAL MIDDLEWARES ────────────────────────────

app.use(cors({
  credentials: true,
}));

app.use(express.json({ limit: '10kb' }));

// Request Logger
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// ─── HEALTH CHECK ──────────────────────────────────
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Zorvyn Finance API is running',
    timestamp: new Date().toISOString(),
  });
});

// ─── ROUTES ────────────────────────────────────────

const userRoutes = require('./routes/user.routes');
const recordRoutes = require('./routes/record.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const adminRoutes = require('./routes/admin.routes');
//professional comman route 

app.use('/api/v1/users', userRoutes);
app.use('/api/v1/records', recordRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);
app.use('/api/v1/admin', adminRoutes);

// ─── 404 HANDLER ───────────────────────────────────
app.all('*', (req, res, next) => {
  next(new AppError(`Cannot find ${req.method} ${req.originalUrl} on this server`, 404));
});

const handlePrismaUniqueConstraint = (err) => {
  const field = err.meta && err.meta.target ? err.meta.target : 'field';
  const message = `Duplicate value for ${field}. Please use another value!`;
  return new AppError(message, 400);
};
const handlePrismaRecordNotFound = () => {
  return new AppError('Record not found in the database', 404);
};

// ─── GLOBAL ERROR HANDLER ──────────────────────────
app.use((err, req, res, next) => {
  let error = { ...err, message: err.message, name: err.name };

  if (error.code === 'P2002') {
    error = handlePrismaUniqueConstraint(error);
  }
  // P2025 is Prisma's code for Record Not Found 
  if (error.code === 'P2025') {
    error = handlePrismaRecordNotFound(error);
  }

  error.statusCode = error.statusCode || 500;
  error.status = error.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    // In development: send full error details for debugging
    res.status(error.statusCode).json({
      status: error.status,
      message: error.message,
      error: error,
      stack: error.stack,
    });
  } else {
    // In production: only send operational errors to client
    if (error.isOperational) {
      res.status(error.statusCode).json({
        status: error.status,
        message: error.message,
      });
    } else {
      // Programming or unknown error — don't leak details
      console.error('ERROR 💥:', error);
      res.status(500).json({
        status: 'error',
        message: 'Something went wrong',
      });
    }
  }
});

module.exports = app;
