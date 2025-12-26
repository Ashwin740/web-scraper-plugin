const express = require('express');
const { analyzeUrl } = require('./src/index');
const logger = require('./src/utils/logger');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post('/analyze', async (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({ error: 'URL is required' });
    }

    try {
        const result = await analyzeUrl(url);
        res.json(result);
    } catch (error) {
        logger.error(error.message);
        res.status(500).json({
            error: 'Analysis failed',
            details: error.message
        });
    }
});

app.listen(PORT, () => {
    logger.info(`Web Plugin Server running on http://localhost:${PORT}`);
});
