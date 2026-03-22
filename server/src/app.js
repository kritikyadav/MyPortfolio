/**
 * app.js - Express Application Setup
 * Configures middleware (CORS, Helmet, JSON body parsing)
 * and mounts all API routes.
 */
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const errorHandler = require('./middleware/errorHandler');
const contactRoutes = require('./routes/contact');

const app = express();

// ─── Security Middleware ──────────────────────────────────────────────────────
// Helmet sets secure HTTP headers
app.use(helmet());

// CORS – allow only the frontend origin defined in .env
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
}));

// ─── Body Parsing ─────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/contact', contactRoutes);

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use(errorHandler);

module.exports = app;
