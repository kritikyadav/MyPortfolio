/**
 * api.js - Axios API Service
 * Creates a pre-configured Axios instance pointing to the backend.
 * All API calls in the app should use this instance.
 */
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 second timeout
});

/**
 * Submit the contact form.
 * @param {{ name: string, email: string, message: string }} data
 */
export const submitContactForm = (data) => api.post('/contact', data);

export default api;
