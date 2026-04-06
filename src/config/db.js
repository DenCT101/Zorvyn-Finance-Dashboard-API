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
