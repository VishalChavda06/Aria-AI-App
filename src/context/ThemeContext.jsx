// Manages dark mode / light mode for the whole app
// When user toggles the theme, every component updates automatically

import { createContext, useContext, useState, useEffect } from "react"
// useEffect → runs code when component mounts or a value changes

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {

  // Check if user already chose a theme last time they visited
  // localStorage is the browser's built-in key-value storage
  // If nothing saved yet, default to "light"
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  )

  // useEffect runs every time "theme" changes
  useEffect(() => {

    // Tailwind's dark mode works by adding/removing class="dark" on <html>
    // So we add or remove "dark" from the root HTML element
    const root = document.documentElement
    // document.documentElement = the <html> tag

    if (theme === "dark") {
      root.classList.add("dark")
      // ↑ Adds class="dark" to <html> → Tailwind activates dark: styles
    } else {
      root.classList.remove("dark")
      // ↑ Removes class="dark" → back to light mode
    }

    // Save the user's choice to localStorage so it persists on refresh
    localStorage.setItem("theme", theme)

  }, [theme])
  // ↑ [theme] means this effect only re-runs when theme value changes

  // Toggle between dark and light
  function toggleTheme() {
    setTheme(prev => prev === "light" ? "dark" : "light")
    // ↑ If currently light → switch to dark, and vice versa
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Custom hook — components call this to get theme and toggleTheme
export function useTheme() {
  return useContext(ThemeContext)
}