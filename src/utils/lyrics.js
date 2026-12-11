/** Index of the line being sung at `position` seconds, or -1 before the first. */
export function activeLineIndex(lyrics, position) {
  let active = -1;
  for (let i = 0; i < lyrics.length && lyrics[i].timestamp <= position; i += 1) active = i;
  return active;
}

// Ge'ez hymns end with an Amharic translation that starts with "ትርጉም".
// It is read, never sung, so it is shown apart and has no timing.
const TRANSLATION_START = /^\s*ትርጉም/;
const TRANSLATION_LABEL = /^\s*ትርጉም[\s፡፦:።-]*/;

/** Splits lyrics into the sung lines and the translation text that follows them. */
export function splitLyrics(lines) {
  const at = lines.findIndex((line) => TRANSLATION_START.test(line.text));
  if (at <= 0) return { sung: lines, translation: [] };
  const translation = lines.slice(at).map((line) => line.text.trim());
  translation[0] = translation[0].replace(TRANSLATION_LABEL, '');
  return { sung: lines.slice(0, at), translation: translation.filter(Boolean) };
}
