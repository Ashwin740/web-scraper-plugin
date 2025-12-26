const { fetchPage } = require('./scraper/fetchPage');
const { extractText } = require('./scraper/extractText');
const { summarizeContent } = require('./ai/summarize');
const logger = require('./utils/logger');

/**
 * Main function to analyze a website URL.
 * Scrapes, cleans, and summarizes the content.
 * 
 * @param {string} url - The URL to analyze.
 * @returns {Promise<Object>} - The analysis result.
 */
async function analyzeUrl(url) {
    if (!url) {
        throw new Error("URL is required");
    }

    try {
        logger.info(`Processing URL: ${url}`);

        // 1. Fetch raw HTML
        const rawHtml = await fetchPage(url);

        // 2. Clean and Extract Text
        const cleanText = extractText(rawHtml);

        // 3. Analyze with AI
        const analysis = await summarizeContent(cleanText);

        return analysis;

    } catch (error) {
        logger.error(`Failed to analyze URL: ${error.message}`);
        throw error;
    }
}

module.exports = { analyzeUrl };
