require('dotenv').config();
const { Client } = require('@modelcontextprotocol/sdk/client/index.js');
const { StdioClientTransport } = require('@modelcontextprotocol/sdk/client/stdio.js');

async function testBrightData() {
  const token = process.env.BRIGHT_DATA_TOKEN;
  console.log('Testing with token:', token ? 'Token exists' : 'No token');

  if (!token || token === 'your_token_here') {
    console.error('No valid token found in .env');
    process.exit(1);
  }

  const client = new Client({ name: "test-client", version: "1.0.0" }, { capabilities: {} });
  const transport = new StdioClientTransport({
    command: "npx",
    args: ["-y", "@brightdata/mcp", "--token", token],
    env: { ...process.env, API_TOKEN: token }
  });

  try {
    console.log('Connecting to Bright Data MCP...');
    await client.connect(transport);
    console.log('Connected successfully!');
    
    console.log('Listing tools...');
    const tools = await client.listTools();
    console.log('Tools available:', tools.tools.map(t => t.name));
    
    console.log('Bright Data connection verified.');
    process.exit(0);
  } catch (error) {
    console.error('Failed to connect to Bright Data:', error);
    process.exit(1);
  }
}

testBrightData();
