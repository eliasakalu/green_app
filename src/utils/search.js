// Amharic has several letters for the same sound (ሀ ሐ ኀ, ሰ ሠ, አ ዐ, ጸ ፀ) and people
// type whichever they like, so both the hymns and the query are folded to one form.

// [first letter of the family to replace, first letter of the family to use].
// A family is 7 consecutive code points, one per vowel.
const FAMILIES = [
  ['ሐ', 'ሀ'],
  ['ኀ', 'ሀ'],
  ['ኸ', 'ሀ'],
  ['ሠ', 'ሰ'],
  ['ዐ', 'አ'],
  ['ፀ', 'ጸ'],
];

const FOLD = new Map();
for (const [from, to] of FAMILIES) {
  for (let vowel = 0; vowel < 7; vowel += 1) {
    FOLD.set(
      String.fromCharCode(from.charCodeAt(0) + vowel),
      String.fromCharCode(to.charCodeAt(0) + vowel)
    );
  }
}
// The 1st and 4th vowels of these two families are pronounced alike.
const VOWEL_FOLD = new Map([
  ['ሃ', 'ሀ'],
  ['ኣ', 'አ'],
]);

export function normalize(text) {
  let out = '';
  for (const ch of String(text ?? '').toLowerCase()) {
    const folded = FOLD.get(ch) ?? ch;
    out += VOWEL_FOLD.get(folded) ?? folded;
  }
  // Punctuation and repeated spaces never matter when searching. The ranges are
  // Latin letters, digits and Ethiopic syllables.
  return out.replace(/[^a-z0-9ሀ-ፚᎀ-ᎏ]+/g, ' ').trim();
}

/**
 * Consonants only, without doubles: "selassie" and "Silase" both become "sls".
 * People spell Amharic in Latin letters in many ways; mostly the vowels differ.
 */
export function latinSkeleton(text) {
  return text.replace(/[aeiouwyh]/g, '').replace(/([a-z])\1+/g, '$1');
}

/** Scores one normalised hymn against a normalised query; 0 means no match. */
export function scoreHymn(entry, query, words) {
  const { title, latin, group, lyrics } = entry;
  if (title === query) return 100;
  if (title.startsWith(query)) return 90;
  if (title.includes(query)) return 80;
  if (latin.includes(query)) return 70;
  if (words.every((word) => title.includes(word) || latin.includes(word))) return 60;
  if (words.every((word) => title.includes(word) || group.includes(word))) return 40;
  if (lyrics.includes(query)) return 20;
  const skeletons = words.map(latinSkeleton);
  if (
    skeletons.every(
      (wanted) => wanted.length >= 3 && entry.latinSkeletons.some((word) => word.startsWith(wanted))
    )
  ) {
    return 10;
  }
  return 0;
}
