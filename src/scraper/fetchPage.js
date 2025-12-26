const puppeteer = require('puppeteer');
const logger = require('../utils/logger');

/**
 * Launches a headless browser and fetches the HTML of the given URL.
 * @param {string} url - The URL to scrape.
 * @returns {Promise<string>} - The raw HTML of the page.
 */
async function fetchPage(url) {
    logger.info(`Launching browser to fetch: ${url}`);
    let browser;
    try {
        browser = await puppeteer.launch({
            headless: "new",
            args: ['--no-sandbox', '--disable-setuid-sandbox'] // Required for some environments
        });
        const page = await browser.newPage();

        // Set User-Agent to avoid being blocked by some sites
        await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

        // Navigate to the URL and wait for network idle
        logger.info('Navigating to page...');
        await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });

        // Get the content
        const html = await page.content();
        logger.info('Page content fetched successfully.');

        return html;
    } catch (error) {
        logger.error(`Error fetching page: ${error.message}`);
        throw error;
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}

module.exports = { fetchPage };
