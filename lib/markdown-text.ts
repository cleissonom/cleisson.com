export function markdownText(value: string): string {
  // CommonMark permits backslash escapes for every ASCII punctuation character.
  return value
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[!-/:-@[-`{-~]/g, "\\$&")
}
