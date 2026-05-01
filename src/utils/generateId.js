// Tiny utility — generates a unique random ID string for each message
// Used as the React key prop so React can track each message correctly

export function generateId() {

  return Date.now().toString(36) + Math.random().toString(36).slice(2)
  // Date.now() → current timestamp in milliseconds e.g. 1714000000000
  // .toString(36) → converts to base-36 (uses letters + numbers) e.g. "lc9xk2"
  // Math.random() → random decimal e.g. 0.4823...
  // .toString(36) → converts that to base-36 e.g. "hf73k"
  // .slice(2) → removes the "0." from the start
  // Combined → something like "lc9xk2hf73k" — unique every time
}