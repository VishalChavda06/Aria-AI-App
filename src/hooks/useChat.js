// Custom React hook — manages ALL chat logic in one place
// Components just call this hook and get everything they need
// No component needs to know HOW messages are sent — this hook handles it

import { useState } from "react"
// useState lets us store data that React watches and re-renders when it changes

import { callClaude } from "../services/claudeApi"
// Import our API function — this hook calls it when user sends a message

import { systemPrompt } from "../prompts/systemPrompt"
// Import the default persona — this is sent to Claude with every message

import { generateId } from "../utils/generateId"
// Import our ID generator — every message gets a unique ID

function getReadableErrorMessage(err) {
  const fallback = "Something went wrong while contacting Claude."
  const rawMessage = err instanceof Error ? err.message : fallback
  const normalized = rawMessage.toLowerCase()

  if (normalized.includes("credit balance is too low")) {
    return "Your Anthropic credits are finished. Please add credits in Plans & Billing, then try again: https://console.anthropic.com/settings/plans"
  }

  return rawMessage
}

// Custom hooks must start with "use" — this is a React rule
export function useChat() {

  // messages is our array of all chat messages
  // Each message looks like: { id, role, content }
  // useState([]) starts it as an empty array
  const [messages, setMessages] = useState([])

  // loading is true while waiting for Claude's reply
  // We use this to show the LoadingDots animation
  const [loading, setLoading] = useState(false)

  // error stores any error message to show the user
  const [error, setError] = useState(null)

  // This function runs when the user clicks Send
  // userText is the string the user typed in PromptInput
  async function sendMessage(userText) {

    // Don't send if the input is empty or just spaces
    if (!userText.trim()) return

    // Reset any previous error when user sends a new message
    setError(null)

    // Build the new user message object
    const userMessage = {
      id: generateId(),
      // ↑ Unique ID so React can track this message in the list

      role: "user",
      // ↑ "user" means this message came from the human
      // Claude expects exactly "user" or "assistant" — no other values

      content: userText.trim()
      // ↑ The actual text, with whitespace trimmed from both ends
    }

    // Add the user message to the messages array immediately
    // The user sees their own message appear right away (before Claude replies)
    const updatedMessages = [...messages, userMessage]
    // ↑ Spread operator — creates a NEW array with all old messages + new one
    // We never mutate state directly in React — always create a new array

    setMessages(updatedMessages)
    // ↑ Update state — React re-renders ChatWindow showing the user's message

    setLoading(true)
    // ↑ Show the LoadingDots animation — Claude is thinking

    try {
      // Call the Claude API with the full conversation history
      // We send updatedMessages (includes the new user message)
      const reply = await callClaude(
        updatedMessages.map(m => ({
          role: m.role,
          content: m.content
        })),
        // ↑ Claude API needs only role and content — not our id field
        // .map() creates a clean array with just what the API needs

        systemPrompt
        // ↑ The AI persona — sent with every request
      )

      // Build the AI reply message object
      const assistantMessage = {
        id: generateId(),
        // ↑ Another unique ID for this message

        role: "assistant",
        // ↑ "assistant" means this message came from Claude

        content: reply
        // ↑ The text Claude returned from callClaude()
      }

      // Add Claude's reply to the messages array
      setMessages([...updatedMessages, assistantMessage])
      // ↑ New array = all previous messages + Claude's reply
      // React re-renders ChatWindow — user sees Claude's response appear
    } catch (err) {
      const errorMessage = getReadableErrorMessage(err)
      setError(errorMessage)
      console.error("sendMessage failed:", err)
    } finally {
      setLoading(false)
      // ↑ Hide the LoadingDots whether success or error
    }
  }

  // Return everything components need from this hook
  return {
    messages,      // the full array of chat messages
    loading,       // boolean — is Claude currently thinking?
    error,         // any error string to display
    sendMessage    // the function to call when user hits Send
  }
  // ↑ Any component that calls useChat() gets these 4 things
}