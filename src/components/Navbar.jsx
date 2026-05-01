// The fixed top bar of the app
// Shows the app name and the dark/light mode toggle

import ThemeToggle from "./ThemeToggle"
// Import the toggle button component we just built

export default function Navbar() {
  return (
    // sticky top-0 → sticks to the top as user scrolls
    // z-10 → sits above all other elements (doesn't get covered)
    // border-b → thin line separating navbar from chat area
    <nav className="sticky top-0 z-10 flex items-center justify-between
      px-6 py-3 border-b border-gray-200 dark:border-gray-700
      bg-white dark:bg-gray-900 transition-colors duration-200">

      {/* Left side — app branding */}
      <div className="flex items-center gap-2">

        {/* Small colored dot as a logo placeholder */}
        <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center
          justify-center text-white text-xs font-bold">
          A
          {/* ↑ "A" for Aria — acts as a simple logo */}
        </div>

        {/* App name */}
        <span className="font-semibold text-gray-900 dark:text-white text-base">
          Aria AI
          {/* ↑ Your app name — change this to whatever you want */}
        </span>

        {/* Live indicator badge */}
        <span className="text-xs px-2 py-0.5 rounded-full bg-green-100
          dark:bg-green-900 text-green-700 dark:text-green-300 font-medium">
          Online
          {/* ↑ Shows the AI is available — purely visual for now */}
        </span>
      </div>

      {/* Right side — theme toggle button */}
      <ThemeToggle />

    </nav>
  )
}