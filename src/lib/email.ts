/* ###########################################################
   ###   ANTONY O'NEILL - PORTFOLIO                         ###
   ###   EMAIL HELPERS - Address validation                 ###
   ###   Used by the contact form                           ###
   ###   Last Updated: 29-12-2026                           ###
   ########################################################### */

// Why: one @, no spaces, and none of the characters a mail library reads as
// a display name or a list (<>, quotes, commas, semicolons, brackets), so the
// address we validate is the address a reply goes to
const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:".]+$/;

// Why 254: the longest address SMTP allows (RFC 5321 path limit)
const EMAIL_MAX_LENGTH = 254;

/**
 * Whether a submitted address is safe to use as the reply-to.
 * @param email - the trimmed address from the form
 * @returns true for a plain user@domain.tld address
 */
export function isValidEmail(email: string): boolean {
  return email.length <= EMAIL_MAX_LENGTH && EMAIL_PATTERN.test(email);
}
