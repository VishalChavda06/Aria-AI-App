// Renders ONE chat message as a styled bubble
// User messages → right side, blue bubble
// AI messages → left side, gray bubble

export default function MessageBubble({ message }) {
  // message prop looks like: { id, role, content }
  // role is either "user" or "assistant"

  // Check if this message was sent by the user
  const isUser = message.role === "user"
  // isUser = true → user's message
  // isUser = false → Claude's message

  return (
    // flex container — controls which side the bubble appears on
    <div className={`flex w-full mb-3 ${
      isUser ? "justify-end" : "justify-start"
      // isUser → push bubble to the RIGHT
      // not isUser → push bubble to the LEFT
    }`}>

      {/* AI avatar — only shown for assistant messages */}
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center
          justify-center text-white text-xs font-bold mr-2 flex-shrink-0 mt-1">
          A
          {/* ↑ "A" for Aria — your AI assistant's initial */}
          {/* flex-shrink-0 prevents the avatar from squishing */}
          {/* mt-1 aligns it with the top of the bubble */}
        </div>
      )}

      {/* The message bubble itself */}
      <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed
        ${isUser
          ? "bg-blue-600 text-white rounded-tr-sm"
          // ↑ User: blue background, white text
          // rounded-tr-sm → flattens the top-right corner (chat bubble effect)

          : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-tl-sm"
          // ↑ AI: light gray background (dark mode: dark gray)
          // rounded-tl-sm → flattens the top-left corner
          // dark: prefix → Tailwind dark mode styles
        }
      `}>

        {/* The actual message text */}
        <p className="whitespace-pre-wrap">
          {message.content}
          {/* whitespace-pre-wrap preserves line breaks in Claude's response */}
          {/* Without it, multi-line replies would show as one long line */}
        </p>

      </div>

      {/* User avatar — only shown for user messages */}
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center
          justify-center text-white text-xs font-bold ml-2 flex-shrink-0 mt-1">
          V
          {/* ↑ "V" for Vishal — the user's initial */}
        </div>
      )}

    </div>
  )
}