// The main scrollable chat area
// Loops through all messages and renders a bubble for each one
// Also shows the loading animation while Claude is thinking

import { useEffect, useRef } from "react"
// useEffect → runs code after render
// useRef → lets us reference a real DOM element directly

import { useChatContext } from "../context/ChatContext"
// Get messages and loading state from global context

import MessageBubble from "./MessageBubble"
// The component that renders each chat bubble

import LoadingDots from "./LoadingDots"
// The bouncing dots animation

export default function ChatWindow() {

  // Pull messages and loading state from global chat context
  const { messages, loading, error } = useChatContext()

  // useRef creates a reference to the bottom of the chat div
  // We use this to auto-scroll down when a new message arrives
  const bottomRef = useRef(null)

  // useEffect runs every time messages or loading changes
  useEffect(() => {
    // Scroll to the bottom div whenever new content appears
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    // ?. is optional chaining — only runs if bottomRef.current exists
    // behavior: "smooth" → animates the scroll instead of jumping
  }, [messages, loading])
  // ↑ Dependency array — effect re-runs when messages or loading changes

  return (
    // flex-1 → takes up all available vertical space between Navbar and Input
    // overflow-y-auto → adds a scrollbar only when content overflows
    // p-4 → padding on all sides
    // space-y-2 → adds vertical gap between each message bubble
    <div className="flex-1 overflow-y-auto p-4 space-y-2
      bg-white dark:bg-gray-900 transition-colors duration-200">

      {/* If no messages yet, show a welcome message */}
      {messages.length === 0 && (
        <div className="flex flex-col items-center justify-center h-full
          text-center text-gray-400 dark:text-gray-500">

          <div className="text-5xl mb-4">✦</div>
          {/* ↑ Decorative icon — gives the empty state a polished look */}

          <h2 className="text-xl font-semibold text-gray-600 dark:text-gray-300 mb-2">
            Hi, I am Aria
          </h2>

          <p className="text-sm max-w-sm">
            Your personal AI assistant. Ask me anything — I am here to help!
          </p>
        </div>
      )}

      {/* Loop through every message and render a bubble */}
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          // ↑ key={message.id} — React needs unique keys to track list items
          // Without this, React can't tell which bubble changed

          message={message}
          // ↑ Pass the full message object to MessageBubble
        />
      ))}

      {/* Show the bouncing dots while Claude is generating a reply */}
      {loading && <LoadingDots />}
      {/* ↑ && means "only render LoadingDots if loading is true" */}

      {error && (
        <div className="mx-auto max-w-2xl rounded-lg border border-red-300
          bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900
          dark:bg-red-950 dark:text-red-200">
          {error}
        </div>
      )}

      {/* Invisible div at the very bottom — we scroll to this */}
      <div ref={bottomRef} />
      {/* ↑ ref={bottomRef} connects this DOM element to our useRef above */}
      {/* When scrollIntoView is called, the page scrolls here */}

    </div>
  )
}