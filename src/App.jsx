// This is the root component — assembles every piece together
// Think of it as the final frame that holds all the puzzle pieces

import { ThemeProvider } from "./context/ThemeContext"
// Wraps the whole app — gives every component access to dark/light mode

import { ChatProvider } from "./context/ChatContext"
// Wraps the whole app — gives every component access to messages/sendMessage

import Navbar from "./components/Navbar"
// The top bar

import ChatWindow from "./components/ChatWindow"
// The scrollable message area

import PromptInput from "./components/PromptInput"
// The input bar at the bottom

export default function App() {
  return (

    // ThemeProvider is the outermost wrapper
    // Everything inside can use useTheme()
    <ThemeProvider>

      {/* ChatProvider is inside ThemeProvider */}
      {/* Everything inside can use useChatContext() */}
      <ChatProvider>

        {/* This div is the full-screen app container */}
        {/* h-screen → exactly 100% of the browser viewport height */}
        {/* flex flex-col → stacks children vertically */}
        {/* overflow-hidden → prevents any accidental page-level scrollbar */}
        <div className="flex flex-col h-screen overflow-hidden
          bg-white dark:bg-gray-900">

          {/* 1. Navbar — fixed at top, never scrolls */}
          <Navbar />

          {/* 2. ChatWindow — fills all remaining space, scrolls internally */}
          <ChatWindow />

          {/* 3. PromptInput — fixed at bottom, never scrolls */}
          <PromptInput />

        </div>

      </ChatProvider>
    </ThemeProvider>
  )
}