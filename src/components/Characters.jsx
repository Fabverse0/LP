import React, { useEffect, useRef, useState } from "react";
import { characters } from "../content/world.js";
import { artworkByPath } from "../content/artwork.js";
import { copyText } from "../content/clipboard.js";
import { LINK_KINDS, addressWith, linkHash, readHash } from "../content/links.js";
import { spelledCount } from "../content/numbers.js";
import SeenIn from "./SeenIn.jsx";
import "./Characters.css";

const KEY_STEPS = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

export default function Characters({ onOpen }) {
  const [activeId, setActiveId] = useState(characters[0].id);
  const tabs = useRef([]);

  // A shared link like /#tokoh/ishida shows that person.
  useEffect(() => {
    function selectFromHash() {
      const id = readHash(window.location.hash, LINK_KINDS.character);
      if (!characters.some((person) => person.id === id)) return;
      setActiveId(id);
      // Focus first: focusing afterwards would cut a smooth scroll short.
      tabs.current[characters.findIndex((person) => person.id === id)]?.focus({ preventScroll: true });
      document.getElementById("characters")?.scrollIntoView();
    }
    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, []);

  const [linkNote, setLinkNote] = useState("");

  async function copyPersonLink(person) {
    const link = `${window.location.origin}${window.location.pathname}${linkHash(LINK_KINDS.character, person.id)}`;
    setLinkNote((await copyText(link)) ? `Tautan ${person.name} disalin.` : link);
  }

  // Choosing a person puts them in the address, without scrolling the page.
  function choose(id) {
    setActiveId(id);
    setLinkNote("");
    window.history.replaceState(null, "", addressWith(linkHash(LINK_KINDS.character, id)));
  }

  function handleKeyDown(event) {
    const current = characters.findIndex((person) => person.id === activeId);
    let next = null;

    if (event.key in KEY_STEPS) {
      next = (current + KEY_STEPS[event.key] + characters.length) % characters.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = characters.length - 1;
    }

    if (next === null) return;
    event.preventDefault();
    choose(characters[next].id);
    tabs.current[next]?.focus();
  }

  return (
    <section className="characters" id="characters" aria-labelledby="characters-title">
      <div className="characters__layout">
        <header className="characters__heading" data-reveal>
          <p className="characters__eyebrow">Tokoh</p>
          <h2 id="characters-title">{spelledCount(characters.length)} orang di satu jalan</h2>
        </header>

        <div className="characters__list" role="tablist" aria-label="Pilih tokoh" aria-orientation="vertical"
          onKeyDown={handleKeyDown}
        >
          {characters.map((person, index) => {
            const selected = person.id === activeId;
            return (
              <button
                key={person.id}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`character-tab-${person.id}`}
                aria-selected={selected}
                aria-controls={`character-panel-${person.id}`}
                tabIndex={selected ? 0 : -1}
                className={`characters__tab${selected ? " is-active" : ""}`}
                onClick={() => choose(person.id)}
              >
                <span className="characters__tab-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="characters__tab-name">{person.name}</span>
                <span className="characters__tab-kanji" lang="ja" aria-hidden="true">
                  {person.kanji}
                </span>
              </button>
            );
          })}
        </div>

        <div className="characters__stage">
          {characters.map((person) => {
            const selected = person.id === activeId;
            return (
              <article
                key={person.id}
                role="tabpanel"
                id={`character-panel-${person.id}`}
                aria-labelledby={`character-tab-${person.id}`}
                inert={!selected}
                tabIndex={selected ? 0 : -1}
                className={`characters__panel${selected ? " is-active" : ""}`}
              >
                <figure className="characters__portrait">
                  <img
                    className="characters__image"
                    {...artworkByPath(person.image.src, "(max-width: 880px) 190vw, 1400px")}
                    alt={person.image.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: person.image.position }}
                  />
                  <span className="characters__kanji" lang="ja" aria-hidden="true">
                    {person.kanji}
                  </span>
                </figure>
                <div className="characters__copy">
                  <p className="characters__role">
                    {person.role} <span lang="ja">· {person.reading}</span>
                  </p>
                  <h3 className="characters__name">{person.name}</h3>
                  {person.bio.map((line) => (
                    <p className="characters__bio" key={line}>
                      {line}
                    </p>
                  ))}
                  <blockquote className="characters__quote">
                    <p>“{person.quote}”</p>
                  </blockquote>
                  <SeenIn entry={person} onOpen={onOpen} />
                  <div className="characters__share">
                    <button className="characters__link" type="button" onClick={() => copyPersonLink(person)}>
                      Salin tautan tokoh
                    </button>
                    {selected && <p className="characters__link-note" role="status">{linkNote}</p>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
