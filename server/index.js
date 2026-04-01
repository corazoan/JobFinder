require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const {
  SSEServerTransport,
} = require("@modelcontextprotocol/sdk/server/sse.js");
const {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} = require("@modelcontextprotocol/sdk/types.js");
const { Client } = require("@modelcontextprotocol/sdk/client/index.js");
const {
  StdioClientTransport,
} = require("@modelcontextprotocol/sdk/client/stdio.js");

const app = express();
app.use(cors());
// Removed app.use(express.json()) globally as it interferes with MCP SSE streams

const mcpServer = new Server(
  {
    name: "JobScraper",
    version: "1.1.0",
  },
  {
    capabilities: {
      tools: {},
    },
  },
);

let brightDataClient = null;

async function getBrightDataClient() {
  if (brightDataClient) return brightDataClient;

  const token = process.env.BRIGHT_DATA_TOKEN;
  if (!token || token.trim() === "") {
    throw new Error("Bright Data Token is missing in server/.env");
  }

  try {
    const client = new Client(
      {
        name: "JobFinder-BrightData-Client",
        version: "1.0.0",
      },
      {
        capabilities: {},
      },
    );

    const transport = new StdioClientTransport({
      command: "npx",
      args: ["-y", "@brightdata/mcp", "--token", token],
      env: { ...process.env, API_TOKEN: token },
    });

    await client.connect(transport);
    brightDataClient = client;
    return client;
  } catch (err) {
    throw new Error(`Bright Data Startup Error: ${err.message}`);
  }
}

const scrapeJobs = async (preferences) => {
  try {
    const client = await getBrightDataClient();
    const searchUrl = `https://www.google.com/search?q=site:linkedin.com/jobs/view OR site:indeed.com/viewjob OR site:internshala.com/job/detail "${preferences.title}" "${preferences.location}"`;

    const result = await client.callTool({
      name: "search_engine",
      arguments: { query: searchUrl, num: 10 },
    });

    let jobs = [];
    if (result.content && result.content[0].type === "text") {
      const searchData = JSON.parse(result.content[0].text);
      const searchResults = searchData.organic || [];

      jobs = searchResults.map((res, i) => {
        const source = res.link.includes("linkedin.com")
          ? "LinkedIn"
          : res.link.includes("indeed.com")
            ? "Indeed"
            : "Internshala";
        return {
          id: `job-${i}-${Date.now()}`,
          title: res.title.split("|")[0].trim(),
          company: res.title.split("|")[1]?.trim() || "View on site",
          location: preferences.location || "Remote/See link",
          source: source,
          link: res.link,
          salary: "Check listing",
          postedDate: "Recent",
          description: res.description || "No description available.",
        };
      });
    }
    return jobs;
  } catch (error) {
    return [
      {
        id: "error",
        title: "Scraping Error",
        company: "System",
        location: "N/A",
        source: "LinkedIn",
        link: "#",
        postedDate: "Error",
        description: `Failure: ${error.message}`,
      },
    ];
  }
};

mcpServer.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "scrape_jobs",
      description: "Scrape REAL jobs from LinkedIn, Indeed, and Internshala",
      inputSchema: {
        type: "object",
        properties: {
          title: { type: "string" },
          location: { type: "string" },
        },
        required: ["title"],
      },
    },
  ],
}));

mcpServer.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name === "scrape_jobs") {
    const jobs = await scrapeJobs(request.params.arguments);
    return { content: [{ type: "text", text: JSON.stringify(jobs) }] };
  }
  throw new Error(`Tool not found: ${request.params.name}`);
});

// SSE Setup
let transport;
app.post("/scrape", express.json(), async (req, res) => {
  try {
    const jobs = await scrapeJobs(req.body); // reuse your existing function
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.get("/hello", async (req, res) => {
  console.log("hello");
  res.json({ name: "hello" });
});
app.get("/mcp", async (req, res) => {
  console.error("New SSE connection");
  if (transport) {
    try {
      await transport.close();
    } catch (e) {
      console.error("Error closing old transport:", e);
    }
  }
  transport = new SSEServerTransport("/mcp/messages", res);
  await mcpServer.connect(transport);
});

app.post("/mcp/messages", express.json(), async (req, res) => {
  console.error("Received message POST:", req.body);
  if (transport) {
    await transport.handlePostMessage(req, res);
  } else {
    res.status(400).send("No active MCP connection");
  }
});

const PORT = 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.error(`Server running on port ${PORT}`);
});
