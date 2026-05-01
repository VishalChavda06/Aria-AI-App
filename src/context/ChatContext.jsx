// This file creates a "global data store" for the whole app
// Without context, you'd have to pass messages and sendMessage
// as props through every component — very messy
// With context, ANY component can access chat data directly

import { createContext, useContext } from "react"
// createContext → creates the global container
// useContext → lets any component READ from that container

import { useChat } from "../hooks/useChat"
// Import our custom hook — ChatContext just wraps it and shares it globally

// Step 1 — Create the context object
// Think of this as creating an empty "box" that will hold our chat data
// null is the default value before the Provider sets the real value
const ChatContext = createContext(null)

// Step 2 — Create the Provider component
// This wraps around your whole app in App.jsx
// Everything inside it can access the chat data
export function ChatProvider({ children }) {
  // children → whatever components are wrapped inside <ChatProvider>
  // In App.jsx this will be your entire UI

  // Call useChat() here — ONE time for the whole app
  // All state lives here, not in individual components
  const chat = useChat()
  // chat = { messages, loading, error, sendMessage }

  return (
    // Provide the chat object to every child component
    // value={chat} makes messages, loading, sendMessage available everywhere
    <ChatContext.Provider value={chat}>
      {children}
      {/* ↑ Renders everything wrapped inside <ChatProvider> in App.jsx */}
    </ChatContext.Provider>
  )
}

// Step 3 — Create a custom hook to READ the context
// Components call useChatContext() instead of useContext(ChatContext)
// This is cleaner and gives a helpful error if used outside the Provider
export function useChatContext() {
  const context = useContext(ChatContext)
  // useContext reads the value from the nearest ChatContext.Provider above it

  if (!context) {
    // If someone uses this hook outside of <ChatProvider>, warn them clearly
    throw new Error("useChatContext must be used inside ChatProvider")
  }

  return context
  // Returns { messages, loading, error, sendMessage }
}