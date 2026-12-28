const languageLabels: Record<string, string> = {
  ts: "TypeScript",
  js: "JavaScript",
  py: "Python",
  go: "Go",
  rs: "Rust",
  rb: "Ruby",
  java: "Java",
  elixir: "Elixir",
};

// Falls back to the key, so that a new language never renders as an empty label
export function getLanguageLabel(key: string) {
  return languageLabels[key] ?? key;
}
