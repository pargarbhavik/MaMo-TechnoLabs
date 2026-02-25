const serverless = require('serverless-http');
const path = require('path');

// Set the correct paths for serverless environment
process.env.NODE_ENV = process.env.NODE_ENV || 'production';

const app = require('../../app');

// Export the serverless handler
exports.handler = serverless(app);
