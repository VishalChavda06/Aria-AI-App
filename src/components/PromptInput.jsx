// The input bar at the bottom of the screen
// User types here, hits Enter or clicks Send
// Also shows quick template buttons above the input

import { useState } from "react"
// useState manages the text currently typed in the input box

import { useChatContext } from "../context/ChatContext"
// Get sendMessage and loading from global context

import { templates } from "../prompts/templates"
// Import the quick prompt templates from our prompt engineering folder

export default function PromptInput() {

  // input stores whatever the user is currently typing
  const [input, setInput] = useState("")

  // Get sendMessage function and loading state from context
  const { sendMessage, loading } = useChatContext()

  // Called when the user clicks Send or presses Enter
  function handleSend() {

    // Don't send if the box is empty or just whitespace
    if (!input.trim()) return

    // Don't send if Claude is still typing a reply
    if (loading) return

    // Call sendMessage from useChat → calls Claude API
    sendMessage(input)

    // Clear the input box after sending
    setInput("")
  }

  // Handle keyboard events in the textarea
  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      // Enter alone → send the message
      e.preventDefault()
      // preventDefault stops the Enter from adding a new line

      handleSend()
    }
    // Shift + Enter → adds a new line (default textarea behavior)
    // We don't intercept Shift+Enter so it works normally
  }

  // Called when user clicks a template button
  function handleTemplate(templatePrompt) {
    setInput(templatePrompt)
    // ↑ Fills the input box with the template text
    // User can then add their content below it and hit Send
  }

  return (
    // Border on top separates this from the chat area
    // bg-white dark:bg-gray-900 matches the chat window background
    <div className="border-t border-gray-200 dark:border-gray-700
      bg-white dark:bg-gray-900 p-4">

      {/* Template buttons row — shown above the input box */}
      <div className="flex gap-2 flex-wrap mb-3">
        {templates.map((template) => (
          <button
            key={template.label}
            // ↑ key needed because we're rendering a list of buttons

            onClick={() => handleTemplate(template.prompt)}
            // ↑ Arrow function so we can pass template.prompt as argument

            className="text-xs px-3 py-1 rounded-full border
              border-gray-300 dark:border-gray-600
              text-gray-600 dark:text-gray-300
              hover:bg-gray-100 dark:hover:bg-gray-700
              transition-colors duration-150"
          >
            {template.label}
            {/* ↑ Shows the button label e.g. "Summarize", "Fix my code" */}
          </button>
        ))}
      </div>

      {/* Input row — textarea + send button side by side */}
      <div className="flex gap-3 items-end">

        {/* The textarea where user types their message */}
        <textarea
          value={input}
          // ↑ Controlled input — React controls what's displayed

          onChange={(e) => setInput(e.target.value)}
          // ↑ Every keystroke updates the input state

          onKeyDown={handleKeyDown}
          // ↑ Listens for Enter key to send

          placeholder="Ask Aria anything..."
          // ↑ Gray hint text shown when the box is empty

          rows={2}
          // ↑ Default height = 2 lines tall

          disabled={loading}
          // ↑ Disables typing while Claude is replying

          className="flex-1 resize-none rounded-xl border
            border-gray-300 dark:border-gray-600
            bg-white dark:bg-gray-800
            text-gray-900 dark:text-white
            placeholder-gray-400 dark:placeholder-gray-500
            p-3 text-sm focus:outline-none
            focus:ring-2 focus:ring-blue-500
            disabled:opacity-50 transition-all"
          // resize-none → prevents user from dragging to resize the textarea
          // focus:ring-2 → blue glow when the user clicks the textarea
          // disabled:opacity-50 → dims it while Claude is thinking
        />

        {/* The Send button */}
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          // ↑ Disabled when loading OR when input is empty

          className="bg-blue-600 hover:bg-blue-700
            disabled:bg-blue-300 dark:disabled:bg-blue-900
            text-white rounded-xl px-5 py-3 text-sm font-medium
            transition-colors duration-150 flex-shrink-0"
          // flex-shrink-0 → button never squishes even if textarea is wide
          // disabled:bg-blue-300 → lighter color when disabled
        >
          {loading ? "..." : "Send"}
          {/* ↑ Shows "..." instead of "Send" while Claude is replying */}
        </button>

      </div>
    </div>
  )
}