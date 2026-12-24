const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s\-()]{7,20}$/;

/**
 * Strips ASCII control characters (except tab/newline) and angle brackets for defense-in-depth sanitization.
 */
export function sanitizeTextInput(value) {
  let clean = '';
  const raw = String(value ?? '');
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    if (
      code === 9 ||
      code === 10 ||
      code === 13 ||
      (code >= 32 && code !== 127 && code !== 60 && code !== 62)
    ) {
      clean += raw[i];
    }
  }
  return clean.trim();
}

/**
 * Validates that a contact field contains either a properly structured email address
 * or a phone number with 7-15 digits.
 */
export function isValidContactValue(value) {
  const trimmed = sanitizeTextInput(value);
  if (!trimmed) return false;
  if (trimmed.includes('@')) return EMAIL_RE.test(trimmed);
  const digits = trimmed.replace(/\D/g, '');
  return PHONE_RE.test(trimmed) && digits.length >= 7 && digits.length <= 15;
}
