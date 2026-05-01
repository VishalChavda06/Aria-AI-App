// This file contains the ONE function that talks directly to Claude AI
// Every AI reply your app shows comes through this function
// Nothing else in the app calls the API — only this file does

// Read the API key from the .env file
// import.meta.env is how Vite exposes environment variables to your code
// VITE_ prefix is required — Vite only exposes variables that start with VITE_
const API_KEY = import.meta.env.VITE_CLAUDE_API_KEY

// The Claude API endpoint — this URL never changes
// We send a POST request to this URL every time the user sends a message
const API_URL = "/api/v1/messages"

// We export this function so useChat.js can import and call it
// messages → array of all previous chat messages (the conversation history)
// systemPrompt → the AI persona string from systemPrompt.js
export async function callClaude(messages, systemPrompt) {
  if (!API_KEY) {
    throw new Error("Missing VITE_CLAUDE_API_KEY in .env")
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "x-api-key": API_KEY,
      "anthropic-version": "2023-06-01",
      // Required when requests originate from browser environments.
      "anthropic-dangerous-direct-browser-access": "true",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages,
    }),
  })

  if (!response.ok) {
    let details = ""

    try {
      const errorData = await response.json()
      details = errorData?.error?.message || ""
    } catch {
      details = ""
    }

    const statusMessage = `Claude API request failed (${response.status})`
    const fullMessage = details ? `${statusMessage}: ${details}` : statusMessage
    throw new Error(fullMessage)
  }

  const data = await response.json()
  return data.content[0].text
}