/**
 * contactController.js - Contact Form Handler
 * Reads validated form data and inserts it into the PostgreSQL contacts table.
 * Returns a graceful error if the database is not yet configured.
 */
const { validationResult } = require('express-validator');
const pool = require('../config/db');

/**
 * POST /api/contact
 * Saves a contact form submission to the database.
 */
const handleContactForm = async (req, res, next) => {
    // Check for validation errors from express-validator middleware
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ errors: errors.array() });
    }

    const { name, email, message } = req.body;

    try {
        const query = `
      INSERT INTO contacts (name, email, message)
      VALUES ($1, $2, $3)
      RETURNING id, created_at
    `;

        const result = await pool.query(query, [name, email, message]);

        return res.status(201).json({
            success: true,
            message: 'Thank you! I will get back to you soon.',
            data: { id: result.rows[0].id },
        });
    } catch (err) {
        // Friendly error when PostgreSQL is not set up yet
        if (err.code === 'ECONNREFUSED' || err.code === '3D000') {
            return res.status(503).json({
                success: false,
                message: 'Database not configured yet. Please set up PostgreSQL.',
            });
        }
        // Pass unexpected errors to the global error handler
        next(err);
    }
};

module.exports = { handleContactForm };
