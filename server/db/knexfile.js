// Pseudocode:
//   shared   -> where the migrations and seeds folders are
//   development -> SQLite file server/db/dev.sqlite3
//   test        -> SQLite in memory (fresh and fast for every test run)
//   production  -> Postgres, using the DATABASE_URL environment variable

import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const shared = {
  migrations: { directory: join(__dirname, 'migrations') },
  seeds: { directory: join(__dirname, 'seeds') },
}

export default {
  development: {
    ...shared,
    client: 'better-sqlite3',
    useNullAsDefault: true,
    connection: { filename: join(__dirname, 'dev.sqlite3') },
  },

  test: {
    ...shared,
    client: 'better-sqlite3',
    useNullAsDefault: true,
    connection: { filename: ':memory:' },
  },

  // The host (Vercel, from its Neon database) provides DATABASE_URL.
  // Vercel starts and stops copies of the server on its own, so keep no
  // idle connections: the database closes them, and an idle connection
  // stops a free Neon database from going to sleep.
  production: {
    ...shared,
    client: 'pg',
    connection: process.env.DATABASE_URL,
    pool: { min: 0, max: 5, idleTimeoutMillis: 10000 },
  },
}
