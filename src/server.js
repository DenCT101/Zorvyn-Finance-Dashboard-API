// ============================================
// SERVER ENTRY POINT
// ============================================

require('dotenv').config();

const app = require('./app');

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`\n🚀 Zorvyn Finance API running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`❤️  Health check: http://localhost:${PORT}/api/v1/health\n`);
});

// ─── GRACEFUL SHUTDOWN ─────────────────────────────

process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION 💥:', err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION 💥:', err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});
