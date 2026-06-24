import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.connect((err, _client, release) => {
  if (err) {
    console.error('Error conectando a Supabase:', err.stack);
    return;
  }
  console.log('Conexión exitosa a Supabase PostgreSQL');
  release();
});

export default pool;
