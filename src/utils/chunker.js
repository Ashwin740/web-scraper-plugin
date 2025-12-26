/**
 * Splits text into chunks of a maximum size to fit within token limits.
 * This is a naive implementation splitting by words.
 * For production, a token-based splitter (like tiktoken) is recommended.
 * 
 * @param {string} text - The input text to split.
 * @param {number} maxChunkSize - Maximum number of characters per chunk.
 * @returns {string[]} - Array of text chunks.
 */
function chunkText(text, maxChunkSize = 12000) {
    if (!text) return [];

    // If text is small enough, return as single chunk
    if (text.length <= maxChunkSize) {
        return [text];
    }

    const chunks = [];
    let currentChunk = '';

    // Split by paragraphs first to preserve some structure
    const paragraphs = text.split('\n');

    for (const paragraph of paragraphs) {
        if ((currentChunk.length + paragraph.length) < maxChunkSize) {
            currentChunk += paragraph + '\n';
        } else {
            // Push current chunk if it has content
            if (currentChunk.trim().length > 0) {
                chunks.push(currentChunk.trim());
            }
            // Start new chunk
            currentChunk = paragraph + '\n';

            // Handle edge case: very long single paragraph
            if (currentChunk.length > maxChunkSize) {
                // Hard split if needed (very rare for clean text)
                const parts = currentChunk.match(new RegExp(`.{1,${maxChunkSize}}`, 'g'));
                if (parts) {
                    chunks.push(...parts.slice(0, -1));
                    currentChunk = parts[parts.length - 1];
                }
            }
        }
    }

    if (currentChunk.trim().length > 0) {
        chunks.push(currentChunk.trim());
    }

    return chunks;
}

module.exports = { chunkText };
