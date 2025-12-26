# Web Scraper & Analyzer Plugin

A reusable Node.js plugin that scrapes website content, removes clutter, and uses OpenAI to generate a structured business functional summary.

## Features
- **Headless Scraping**: Uses Puppeteer to handle dynamic JS-heavy sites.
- **Smart Cleaning**: Strips ads, scripts, and navigation to save tokens.
- **AI Analysis**: Returns specific JSON business data (Value Proposition, Target Audience, etc.).
- **Dual Interface**: Use it as a CLI tool or a REST API server.

## Installation

1. Clone the repository (or go to folder):
   ```bash
   cd webplugin
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment:
   Create a `.env` file in the root:
   ```env
   OPENAI_API_KEY=your_sk_key_here
   ```

## Usage

### 1. Command Line (CLI)
Analyze a URL and see the result in the console:
```bash
node cli.js --url https://example.com
```

Save to a file:
```bash
node cli.js --url https://example.com --output result.json
```

### 2. REST API Server
Start the server:
```bash
npm start
```
*Server runs on port 3000 by default.*

**Test with cURL:**
```bash
curl -X POST http://localhost:3000/analyze \
     -H "Content-Type: application/json" \
     -d '{"url": "https://example.com"}'
```

---
**Author**: Sujal
