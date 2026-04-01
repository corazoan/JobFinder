.PHONY: install server client dev

# Install dependencies for both root (client) and server
install:
	@echo "Installing client dependencies..."
	npm install
	@echo "Installing server dependencies..."
	cd server && npm install

# Run the MCP server
server:
	@echo "Starting MCP server on port 3000..."
	cd server && node index.js

# Run the Expo client
client:
	@echo "Starting Expo client..."
	npm start

# Run both concurrently
dev:
	@echo "Starting both Server and Client..."
	(cd server && node index.js) & npm start
