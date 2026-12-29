/** botCheck - Settings shared by the browser and server halves of the contact form's bot check */

// Why 'basic': it is free on every plan, 'deepAnalysis' is billed per call. Both
// halves must ask for the same level or every message is treated as a bot's.
export const BOT_CHECK_LEVEL = 'basic' as const;
