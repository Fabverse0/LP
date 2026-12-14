import React from "react";
import { chaptersMentioning } from "../content/mentions.js";
import "./SeenIn.css";

/** The chapters where a character or word turns up, each opening the reader. */
export default function SeenIn({ entry, onOpen }) {
  const found = chaptersMentioning(entry);
  if (found.length === 0) return null;

  return (
    <div className="seen-in">
      <span>Muncul di</span>
      {found.map((chapter) => (
        <button
          key={chapter.id}
          type="button"
          aria-label={`Baca bab ${chapter.number}: ${chapter.title}`}
          onClick={() => onOpen?.(chapter.id)}
        >
          Bab {chapter.number}
        </button>
      ))}
    </div>
  );
}
