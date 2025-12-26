require('dotenv').config();
const OpenAI = require('openai');
const logger = require('../utils/logger');

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
    logger.warn('OPENAI_API_KEY is not set in .env file. AI features will fail.');
}

const openai = new OpenAI({
    apiKey: apiKey,
});

module.exports = openai;
