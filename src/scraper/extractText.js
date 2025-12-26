const TurndownService = require('turndown');
const logger = require('../utils/logger');
const jsdom = require('jsdom');
const { JSDOM } = jsdom;

/**
 * Converts raw HTML into clean Markdown text.
 * @param {string} html - The raw HTML string.
 * @returns {string} - Cleaned markdown text.
 */
function extractText(html) {
    logger.info('Cleaning HTML content...');

    // Create a virtual DOM to manipulate the HTML
    const dom = new JSDOM(html);
    const document = dom.window.document;

    // Remove unwanted elements
    const elementsToRemove = ['script', 'style', 'noscript', 'iframe', 'svg', 'footer', 'nav'];
    elementsToRemove.forEach(tag => {
        const elements = document.querySelectorAll(tag);
        elements.forEach(el => el.remove());
    });

    // Extract the main content (try common main content selectors first)
    // If no main content found, fall back to body
    let contentElement = document.querySelector('main') ||
        document.querySelector('article') ||
        document.querySelector('#content') ||
        document.body;

    const cleanHtml = contentElement.innerHTML;

    // Convert to Markdown
    const turndownService = new TurndownService({
        headingStyle: 'atx',
        codeBlockStyle: 'fenced'
    });

    const markdown = turndownService.turndown(cleanHtml);
    logger.info(`Content cleaned. Length: ${markdown.length} characters.`);

    return markdown;
}

module.exports = { extractText };
