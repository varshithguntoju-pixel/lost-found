import crypto from 'crypto';

const SECRET_KEY = process.env.HMAC_SECRET || 'lost-and-found-detective-hmac-secret-key-2026';

/**
 * Generates a cryptographically secure random pickup passcode
 * Example output: "LFD-892-419"
 */
export function generateHighEntropyPassCode(): string {
  const randomBytes = crypto.randomBytes(3);
  const part1 = Math.floor(100 + (randomBytes[0] / 255) * 899);
  const part2 = Math.floor(100 + (randomBytes[1] / 255) * 899);
  return `LFD-${part1}-${part2}`;
}

/**
 * Creates a keyed HMAC-SHA256 hash of a sensitive string
 */
export function hashSensitiveData(data: string): string {
  return crypto.createHmac('sha256', SECRET_KEY).update(data.toLowerCase().trim()).digest('hex');
}

/**
 * Sanitizes input text to prevent XSS or dangerous script injection
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

/**
 * Compares two strings securely against timing attacks
 */
export function safeCompareStrings(a: string, b: string): boolean {
  const hashA = hashSensitiveData(a);
  const hashB = hashSensitiveData(b);
  return crypto.timingSafeEqual(Buffer.from(hashA), Buffer.from(hashB));
}
