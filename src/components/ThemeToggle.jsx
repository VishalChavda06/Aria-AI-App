// A button that switches between dark and light mode
// Used inside Navbar

import { useTheme } from "../context/ThemeContext"
// Get theme and toggleTheme from our ThemeContext

export default function ThemeToggle() {

  const { theme, toggleTheme } = useTheme()
  // theme → "light" or "dark"
  // toggleTheme → function that switches between them

  return (
    <button
      onClick={toggleTheme}
      // ↑ Calls toggleTheme every time this button is clicked

      className="w-9 h-9 rounded-full flex items-center justify-center
        text-gray-600 dark:text-gray-300
        hover:bg-gray-100 dark:hover:bg-gray-700
        transition-colors duration-200"

      aria-label="Toggle theme"
      // ↑ Accessibility — screen readers announce what the button does
    >
      {/* Show moon icon in light mode, sun icon in dark mode */}
      {theme === "light" ? "🌙" : "☀️"}
      {/* ↑ Light mode → show moon (click to go dark)  */}
      {/* ↑ Dark mode → show sun (click to go light)   */}
    </button>
  )
}