// These are quick-start prompt templates
// The user can click them in the UI to auto-fill the input box
// This saves the user time and shows smart prompt engineering thinking

export const templates = [

  {
    label: "Summarize",
    // label → the text shown on the button in the UI
    prompt: "Please summarize the following text in bullet points:\n\n"
    // prompt → what gets pasted into the input box
    // \n\n adds two blank lines so the user can paste their text below
  },

  {
    label: "Fix my code",
    prompt: "Find and fix any bugs in this code. Explain what was wrong:\n\n"
    // This uses Claude's coding strength
    // The explanation part is prompt engineering — we ask for reasoning too
  },

  {
    label: "Explain simply",
    prompt: "Explain this in very simple words, as if I am 15 years old:\n\n"
    // "as if I am 15 years old" is a classic prompt engineering technique
    // It forces Claude to avoid jargon and use plain language
  },

  {
    label: "Write email",
    prompt: "Write a professional email for the following situation:\n\n"
  },

  {
    label: "Translate",
    prompt: "Translate the following text to English and explain any cultural context:\n\n"
  }

]
// ↑ Array of 5 template objects — each has a label and a prompt string