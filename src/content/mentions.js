// Who and what a chapter talks about, read from its own text.
import { availableChapters } from "./chapters.js";
import { characters, glossary } from "./world.js";

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Whole words only, allowing the possessive "-nya". */
export function mentionsAny(text, names) {
  const pattern = names.map(escape).join("|");
  return new RegExp(`(?<!\\p{L})(?:${pattern})(?:nya)?(?!\\p{L})`, "iu").test(text);
}

const chapterText = (chapter) => [chapter.title, chapter.intro, ...chapter.paragraphs].join(" ");

const namesOf = (entry) => entry.mentions ?? [entry.term];

export function wordsIn(chapter, entries = glossary) {
  const text = chapterText(chapter);
  return entries.filter((entry) => mentionsAny(text, namesOf(entry)));
}

export function peopleIn(chapter, people = characters) {
  const text = chapterText(chapter);
  return people.filter((person) => mentionsAny(text, person.mentions));
}

/** The readable chapters that mention a character or a glossary word. */
export function chaptersMentioning(entry, list = availableChapters) {
  return list.filter((chapter) => mentionsAny(chapterText(chapter), namesOf(entry)));
}
