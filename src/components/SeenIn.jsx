import React from "react";
import { chaptersMentioning } from "../content/mentions.js";
import "./SeenIn.css";

/** The chapters where a character or word turns up, each opening the reader. */
export default function SeenIn({ entry, onOpen }) {
  return (
    <div className="seen-in">
      <span>Muncul di</span>
      {chaptersMentioning(entry).map((chapter) => (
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
