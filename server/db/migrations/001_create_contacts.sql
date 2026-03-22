-- 001_create_contacts.sql
-- Migration: Create contacts table for portfolio contact form submissions
-- Run this after setting up PostgreSQL:
--   psql -U postgres -d portfolio_db -f server/db/migrations/001_create_contacts.sql

CREATE TABLE IF NOT EXISTS contacts (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  email       VARCHAR(150)  NOT NULL,
  message     TEXT          NOT NULL,
  created_at  TIMESTAMPTZ   DEFAULT NOW()
);
