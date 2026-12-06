# ServerBot

A Discord bot that helps set up a Discord server using AI. It exposes tools (e.g. `create_channel`, `create_role`) that the model calls to manage the server on behalf of the owner.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file:

   ```env
   DISCORD_TOKEN=your_discord_bot_token
   GEMINI_API_KEY=your_gemini_api_key
   OWNER_ID=your_discord_user_id
   ```

3. Start the bot:

   ```bash
   node index.js
   ```

## Usage

Send a message to the bot in a server where it has permissions. Only the user whose ID matches `OWNER_ID` can trigger it. The bot replies with messages and performs server setup actions via AI tool calls.

## Dependencies

- `discord.js`
- `dotenv`
- `openai` (used with the Gemini OpenAI-compatible endpoint)
