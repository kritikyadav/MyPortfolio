/**
 * contact.js - Contact Route
 * Validates incoming POST /api/contact requests before
 * passing them to the controller.
 */
const { Router } = require('express');
const { body } = require('express-validator');
const { handleContactForm } = require('../controllers/contactController');

const router = Router();

// Validation rules for contact form submission
const contactValidation = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required')
        .isLength({ max: 100 }).withMessage('Name must be under 100 characters'),
    body('email')
        .trim()
        .isEmail().withMessage('Valid email is required')
        .isLength({ max: 150 }).withMessage('Email must be under 150 characters'),
    body('message')
        .trim()
        .notEmpty().withMessage('Message is required')
        .isLength({ min: 10, max: 2000 }).withMessage('Message must be 10–2000 characters'),
];

// POST /api/contact
router.post('/', contactValidation, handleContactForm);

module.exports = router;
