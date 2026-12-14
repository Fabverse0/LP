import React from "react";
import { LINK_KINDS } from "../content/links.js";
import { peopleIn, wordsIn } from "../content/mentions.js";

/** Characters and words from this chapter, each a way out to its own section. */
export default function ChapterCast({ chapter, onVisit }) {
  const groups = [
    { label: "Tokoh", kind: LINK_KINDS.character, items: peopleIn(chapter), name: (person) => person.name },
    { label: "Kata", kind: LINK_KINDS.word, items: wordsIn(chapter), name: (entry) => entry.term },
  ].filter((group) => group.items.length > 0);

  return (
    <div className="reader__cast">
      {groups.map((group) => (
        <div key={group.kind} role="group" aria-label={`${group.label} di bab ini`}>
          <p>{group.label} di bab ini</p>
          <ul>
            {group.items.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => onVisit?.(group.kind, item.id)}>
                  {group.name(item)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
