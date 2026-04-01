# JobFinder MCP Server

This server handles scraping jobs from LinkedIn, Indeed, and Internshala based on user preferences using the Model Context Protocol (MCP).

## Prerequisites
- Node.js installed.
- Expo app running.

## Setup & Running

1. **Navigate to the server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies (if not already done):**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   node index.js
   ```

The server will be running on `http://localhost:3001`.

## MCP Endpoints
- **SSE Connection:** `http://localhost:3001/mcp`
- **Messages Endpoint:** `http://localhost:3001/mcp/messages`

## Tools Provided
- `scrape_jobs`: Takes `title`, `location`, `type`, and `experience` as input and returns a list of jobs.

## Note on Real Scraping
The current implementation uses mock data. To enable real scraping:
1. Integrate a 3rd party scraping API (e.g., BrightData, Apify, or SerpApi).
2. Update the `scrapeJobs` function in `server/index.js` to call these APIs.
3. Handle API keys securely (e.g., via `.env` files).
