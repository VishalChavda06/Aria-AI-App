# Aria AI Chat App

A modern React + Vite chat UI that connects to Anthropic Claude.

## Features

- Clean chat interface with user/assistant message bubbles
- Dark/light theme toggle
- Prompt template quick actions
- Auto-scroll to latest message
- Friendly in-app API error handling
- Anthropic integration through Vite dev proxy (`/api` -> `https://api.anthropic.com`)

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- PostCSS + Autoprefixer
- ESLint

## Project Setup

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment variables

Copy `.env.example` to `.env` and set your Claude key:

```env
VITE_CLAUDE_API_KEY=your-api-key-here
VITE_APP_NAME=AI Chat
```

Important:

- Variable must start with `VITE_` to be available in browser code.
- Restart `npm run dev` after changing `.env`.

### 3) Run development server

```bash
npm run dev
```

Open the app at `http://localhost:5173`.

### 4) Production build

```bash
npm run build
npm run preview
```

## NPM Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Build production bundle
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint checks

## How API Requests Work

1. User types in `PromptInput` and sends message.
2. `useChat` appends the user message and calls `callClaude`.
3. `callClaude` sends POST request to `/api/v1/messages`.
4. Vite proxy forwards `/api/*` to `https://api.anthropic.com/*`.
5. Claude response is returned and rendered as assistant message.

Current Claude request headers include:

- `x-api-key`
- `anthropic-version: 2023-06-01`
- `anthropic-dangerous-direct-browser-access: true`
- `content-type: application/json`

## Error Handling

The app now shows clear errors in the chat area instead of only logging generic failures.

Example handled cases:

- Missing `.env` API key
- API auth failures (`401`)
- Anthropic billing/credits issues
- Network or request failures

If you see:

`Your credit balance is too low to access the Anthropic API`

go to [Anthropic Plans & Billing](https://console.anthropic.com/settings/plans) and add credits.

## Project Structure

```text
src/
  components/
    Navbar.jsx         # Header + app label + theme toggle
    ThemeToggle.jsx    # Light/dark mode switch
    ChatWindow.jsx     # Message list, loading state, error card
    MessageBubble.jsx  # Single chat bubble UI
    LoadingDots.jsx    # Typing/loading animation
    PromptInput.jsx    # Textarea, Enter-to-send, template buttons
  context/
    ThemeContext.jsx   # Global theme state
    ChatContext.jsx    # Global chat state provider
  hooks/
    useChat.js         # Main chat logic, API call orchestration
  services/
    claudeApi.js       # Direct Claude API request function
  prompts/
    systemPrompt.js    # System role/persona prompt
    templates.js       # Quick prompt templates
    personas.js        # Persona-related prompt data
  utils/
    generateId.js      # Message id helper
  App.jsx              # Root layout composition
  main.jsx             # React entry point
  index.css            # Tailwind entry stylesheet

vite.config.js         # React plugin + /api proxy
postcss.config.js      # Tailwind v4 PostCSS plugin setup
tailwind.config.js     # Tailwind config
.env.example           # Required env variable template
```

## Troubleshooting

### `401 Unauthorized`

- Check `VITE_CLAUDE_API_KEY` is correct.
- Ensure dev server restarted after `.env` update.
- Confirm key belongs to the correct Anthropic workspace/account.

### `400 credit balance is too low`

- Account has no active credits.
- Recharge in [Plans & Billing](https://console.anthropic.com/settings/plans).

### Tailwind/PostCSS plugin errors

For Tailwind v4, keep PostCSS config with `@tailwindcss/postcss` plugin.

### Proxy/API path issues

- API URL in code should stay `/api/v1/messages`.
- Vite proxy must rewrite `/api` prefix correctly.

## Notes

- This app currently calls Anthropic directly from the browser via proxy.
- For production apps, consider moving API calls to a backend to better protect API keys.
