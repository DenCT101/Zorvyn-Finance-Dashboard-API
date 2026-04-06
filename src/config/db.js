// ============================================
// DATABASE CONNECTION — Prisma Client with Adapter
// ============================================
// Prisma v7 + Supabase setup:
//
// WHY an adapter?
// Supabase uses pgbouncer for connection pooling (port 6543).
// Prisma v7 requires a "driver adapter" to connect through
// poolers. We use @prisma/adapter-pg with the 'pg' library.
//
// HOW IT WORKS:
// 1. pg.Pool creates a connection pool to Supabase (pooled URL)
// 2. PrismaPg wraps that pool as a Prisma adapter
// 3. PrismaClient uses the adapter to run all queries
//
// WHY a singleton?
// In development, nodemon restarts the server on every file
// change. Without a singleton, each restart creates a NEW
// pool, quickly exhausting connections (Supabase limits ~15).
// ============================================

const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const { Pool } = require('pg');

const globalForPrisma = globalThis;

let prisma;

if (globalForPrisma.prisma) {
  prisma = globalForPrisma.prisma;
} else {
  // Create a pg connection pool using the POOLED URL (port 6543)
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  // Wrap the pool with Prisma's pg adapter
  const adapter = new PrismaPg(pool);

  // Create the Prisma client with the adapter
  prisma = new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });
}

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

module.exports = prisma;
