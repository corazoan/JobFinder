# JobFinder

A cross-platform (Android & Web) Expo application that uses an MCP (Model Context Protocol) server to scrape job data from LinkedIn, Indeed, and Internshala based on user preferences.

## Features
- **User Preferences:** Form to set job title, location, type, and experience.
- **MCP Integration:** Uses an external Node.js MCP server for scraping logic.
- **Rich UI:** Modern, responsive design with support for Light and Dark modes.
- **Job Feed:** Real-time display of job opportunities with direct apply links.

## Getting Started

1. **Install App Dependencies:**
   ```bash
   npm install
   ```

2. **Setup MCP Server:**
   See [README_MCP.md](./README_MCP.md) for instructions on running the server.

3. **Start the App:**
   ```bash
   npx expo start
   ```

## Project Structure
- `app/`: Expo Router application screens.
- `components/`: Reusable UI components.
- `hooks/`: Custom hooks for state management (JobStore).
- `lib/`: MCP client integration.
- `server/`: Node.js MCP server implementation.
