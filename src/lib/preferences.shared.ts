/** Browser-safe options shared by the settings UI and server validation. */
export const AI_LANGUAGES = [
  "English",
  "Spanish",
  "French",
  "German",
  "Portuguese",
  "Hindi",
  "Bengali",
  "Arabic",
  "Japanese",
] as const;

export type AiLanguage = (typeof AI_LANGUAGES)[number];