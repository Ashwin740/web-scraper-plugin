const openai = require('./openaiClient');
const logger = require('../utils/logger');
const { chunkText } = require('../utils/chunker');

/**
 * Helper to validate if string is valid JSON
 */
function tryParseJSON(jsonString) {
    try {
        return JSON.parse(jsonString);
    } catch (e) {
        return null;
    }
}

/**
 * Analyzes the text content and returns a structured business summary.
 * @param {string} text - The cleaned text content of the website.
 * @returns {Promise<Object>} - The structured JSON summary.
 */
async function summarizeContent(text) {
    logger.info('Starting AI analysis...');

    // 1. Chunk only if extremely large (OpenAI GPT-4o has 128k context, so usually fine without strict chunking for summaries)
    // However, to be safe and save costs, we'll take the first ~15k chars which usually contains the core pitch.
    // For a real production app, you might want to Map-Reduce (summarize chunks then summarize summaries).
    const truncatedText = text.slice(0, 20000);

    if (text.length > 20000) {
        logger.warn('Text contents too long, truncating to first 20000 characters for analysis.');
    }

    const systemPrompt = `
    You are an expert Business Analyst. 
    Your task is to analyze the provided website content and extract key business information.
    
    Return the response strictly as a valid JSON object. Do not include markdown formatting (like \`\`\`json).
    
    The JSON object must have this structure:
    {
        "business_name": "Name of the company or product",
        "industry": "The industry sector",
        "core_value_proposition": "A concise sentence describing their main promise",
        "key_features": ["Feature 1", "Feature 2", ...],
        "target_audience": "Who this is for",
        "pricing_model": "Freemium / Paid / Contact Sales / etc. (if visible)"
    }
    `;

    try {
        const completion = await openai.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: `Here is the website content:\n\n${truncatedText}` }
            ],
            model: "gpt-4o", /* or gpt-3.5-turbo if 4o unavailable */
            response_format: { type: "json_object" },
            temperature: 0.3,
        });

        const content = completion.choices[0].message.content;
        logger.info('AI Analysis completed.');

        const jsonResponse = tryParseJSON(content);
        if (!jsonResponse) {
            throw new Error("Failed to parse AI response as JSON");
        }

        return jsonResponse;

    } catch (error) {
        logger.error(`Error during AI summarization: ${error.message}`);
        throw error;
    }
}

module.exports = { summarizeContent };
