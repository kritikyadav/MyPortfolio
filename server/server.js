/**
 * server.js - Entry Point
 * Loads environment variables, initializes the Express app,
 * and starts the HTTP server.
 */
require('dotenv').config();
const app = require('./src/app');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
