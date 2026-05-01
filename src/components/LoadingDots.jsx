// Shows an animated "..." while Claude is thinking
// Small component but important for user experience
// Without this the user would stare at a frozen screen

export default function LoadingDots() {
  return (
    // Align to the left side — same side as AI messages
    <div className="flex justify-start px-4">

      {/* The bubble container — matches the AI message bubble style */}
      <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl px-4 py-3">

        {/* Three dots side by side */}
        <div className="flex gap-1 items-center">

          {/* Each dot is a small circle with a bounce animation */}
          {/* animation-bounce is a built-in Tailwind animation */}
          {/* Each dot has a different delay so they bounce one after another */}

          <span
            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          {/* ↑ First dot — bounces immediately */}

          <span
            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          {/* ↑ Second dot — starts bouncing 150ms after first */}

          <span
            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
          {/* ↑ Third dot — starts bouncing 300ms after first */}
          {/* Together they create a wave effect */}

        </div>
      </div>
    </div>
  )
}