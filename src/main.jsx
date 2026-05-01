// This is already created by Vite — just replace its content with this

import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App.jsx"
import "./index.css"
// ↑ index.css loads Tailwind — must be imported here

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    {/* ↑ Your entire app starts here */}
    {/* React.StrictMode helps catch bugs during development */}
  </React.StrictMode>
)