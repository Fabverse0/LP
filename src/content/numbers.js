const WORDS = [
  "nol", "satu", "dua", "tiga", "empat", "lima",
  "enam", "tujuh", "delapan", "sembilan", "sepuluh",
];

/** A small count spelled in Indonesian, capitalised for the start of a sentence. */
export function spelledCount(count) {
  const word = WORDS[count] ?? String(count);
  return word.charAt(0).toUpperCase() + word.slice(1);
}
