const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const { analyzeUrl } = require('./src/index');
const logger = require('./src/utils/logger');
const fs = require('fs');
const path = require('path');

const argv = yargs(hideBin(process.argv))
    .option('url', {
        alias: 'u',
        type: 'string',
        description: 'The URL of the website to analyze',
        demandOption: true
    })
    .option('output', {
        alias: 'o',
        type: 'string',
        description: 'Path to save the output JSON (optional)',
    })
    .help()
    .argv;

async function runCallback() {
    try {
        const result = await analyzeUrl(argv.url);

        console.log('\n--- Analysis Result ---\n');
        console.log(JSON.stringify(result, null, 2));
        console.log('\n-----------------------\n');

        if (argv.output) {
            const outputPath = path.resolve(argv.output);
            fs.writeFileSync(outputPath, JSON.stringify(result, null, 2));
            logger.info(`Result saved to ${outputPath}`);
        }

        // Explicit exit to ensure Puppeteer processes die
        process.exit(0);
    } catch (error) {
        logger.error(error.message);
        process.exit(1);
    }
}

runCallback();
