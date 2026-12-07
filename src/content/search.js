// "ronin" should find "rōnin": compare without case or diacritics.
const fold = (text) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Glossary entries whose term, reading, kanji or meaning contains the query. */
export function searchGlossary(entries, query) {
  const needle = fold(query.trim());
  if (!needle) return entries;
  return entries.filter((entry) =>
    [entry.term, entry.romaji, entry.kanji, entry.meaning].some((field) =>
      fold(field).includes(needle),
    ),
  );
}
