import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

import * as schema from './schema.ts'

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  console.error('DATABASE_URL is not defined!')
} else {
  // Log masked connection string for debugging
  const masked = connectionString.replace(/\/\/([^:]+):([^@]+)@/, '//$1:***@')
  console.log('[DB] Connection string:', masked)
}

const pool = new Pool({
  connectionString: connectionString!,
  ssl: {
    rejectUnauthorized: false,
  },
})

pool.on('error', (err) => {
  console.error('Unexpected pool error:', err)
})

export const db = drizzle(pool, { schema })
