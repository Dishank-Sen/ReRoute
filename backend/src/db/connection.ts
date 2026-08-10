import pg from 'pg'

const { Pool } = pg

export const pool = new Pool({
  user: process.env.DB_USER || 'reroute',
  password: process.env.DB_PASSWORD || 'reroute_dev_password',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || 'reroute_db'
})

export async function query<T = any>(text: string, params?: any[]): Promise<T[]> {
  const result = await pool.query(text, params)
  return result.rows as T[]
}

export async function initialize() {
  try {
    const result = await pool.query('SELECT NOW()')
    console.log('✓ Database connected:', result.rows[0])
  } catch (err) {
    console.error('✗ Database connection failed:', err)
    process.exit(1)
  }
}
