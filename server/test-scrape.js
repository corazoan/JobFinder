require('dotenv').config();
const { Client } = require('@modelcontextprotocol/sdk/client/index.js');
const { StdioClientTransport } = require('@modelcontextprotocol/sdk/client/stdio.js');
const { CallToolRequestSchema } = require('@modelcontextprotocol/sdk/types.js');

async function testScrape() {
  const token = process.env.BRIGHT_DATA_TOKEN;
  const client = new Client({ name: "test-client", version: "1.0.0" }, { capabilities: {} });
  const transport = new StdioClientTransport({
    command: "npx",
    args: ["-y", "@brightdata/mcp", "--token", token],
    env: { ...process.env, API_TOKEN: token }
  });
  try {
    console.log('Connecting to Bright Data MCP...');
    await client.connect(transport);
    
    const preferences = { title: "React Developer", location: "Remote" };
    const searchUrl = `https://www.google.com/search?q=site:linkedin.com/jobs/view OR site:indeed.com/viewjob OR site:internshala.com/job/detail "${preferences.title}" "${preferences.location}"`;
    
    console.log('Calling search_engine...');
    const result = await client.callTool({
      name: "search_engine",
      arguments: { query: searchUrl, num: 10 }
    });

    console.log('Result:', JSON.stringify(result, null, 2));
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

testScrape();
