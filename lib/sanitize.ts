/**
 * Converts a string to a safe filename
 * @param str - The string to sanitize
 * @param ext - The file extension (default: 'mp3')
 * @returns A safe filename
 */
export function toSafeFilename(str: string, ext = 'mp3'): string {
  return `${str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}.${ext}`;
}

/**
 * Generates a timestamp string in YYYYMMDD-HHmm format
 */
export function getTimestamp(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${year}${month}${day}-${hours}${minutes}`;
}

/**
 * Generates a filename for a voiceover
 * @param title - The title/text snippet
 * @param voiceName - The voice name
 * @returns A formatted filename
 */
export function generateVoiceoverFilename(
  title: string,
  voiceName: string
): string {
  const sanitizedTitle = title.slice(0, 30); // Limit title length
  const sanitizedVoice = toSafeFilename(voiceName, '');
  const timestamp = getTimestamp();
  return toSafeFilename(`${sanitizedTitle}-${sanitizedVoice}-${timestamp}`);
}

