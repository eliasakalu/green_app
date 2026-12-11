/** Index of the line being sung at `position` seconds, or -1 before the first. */
export function activeLineIndex(lyrics, position) {
  let active = -1;
  for (let i = 0; i < lyrics.length && lyrics[i].timestamp <= position; i += 1) active = i;
  return active;
}
