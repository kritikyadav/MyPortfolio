/**
 * db.js - PostgreSQL Connection Pool
 * Creates a pool of connections using the `pg` library.
 * All DB credentials are read from environment variables.
 *
 * SETUP: Install PostgreSQL from https://www.postgresql.org/download/windows/
 * Then run: psql -U postgres -c "CREATE DATABASE portfolio_db;"
 * Then run the migration in /db/migrations/001_create_contacts.sql
 */
const { Pool } = require('pg');

const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'portfolio_db',
});

// Test connection on startup (non-fatal – server runs even if DB is unavailable)
pool.connect()
    .then(client => {
        console.log('✅ PostgreSQL connected successfully');
        client.release();
    })
    .catch(err => {
        console.warn('⚠️  PostgreSQL not connected – contact form will be unavailable.');
        console.warn('   Install PostgreSQL and create "portfolio_db" to enable it.');
        console.warn('   Error:', err.message);
    });

module.exports = pool;
