import React, { useEffect, useRef, useState } from "react";
import { copyText } from "../content/clipboard.js";
import { LINK_KINDS, addressWith, linkHash, readHash } from "../content/links.js";
import { searchGlossary } from "../content/search.js";
import { glossary } from "../content/world.js";
import { spelledCount } from "../content/numbers.js";
import SeenIn from "./SeenIn.jsx";
import "./Glossary.css";

export default function Glossary({ onOpen }) {
  const [query, setQuery] = useState("");
  const matches = searchGlossary(glossary, query);
  const field = useRef(null);

  // "/" jumps to the search box, as on many reading sites.
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select"))) return;
      if (document.querySelector("dialog[open]")) return;
      event.preventDefault();
      field.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // A shared link like /#kata/lentera opens that word, even if a search hides it.
  const [target, setTarget] = useState(null);

  useEffect(() => {
    function readTarget() {
      const id = readHash(window.location.hash, LINK_KINDS.word);
      if (!glossary.some((entry) => entry.id === id)) return;
      setQuery("");
      setTarget(id);
    }
    readTarget();
    window.addEventListener("hashchange", readTarget);
    return () => window.removeEventListener("hashchange", readTarget);
  }, []);

  useEffect(() => {
    if (!target) return;
    const item = document.getElementById(`kata-${target}`);
    if (!item) return;
    item.open = true;
    // Focus first: focusing afterwards would cut a smooth scroll short.
    item.querySelector("summary")?.focus({ preventScroll: true });
    item.scrollIntoView();
    setTarget(null);
  }, [target]);

  const [linkNote, setLinkNote] = useState({ id: null, text: "" });

  async function copyWordLink(entry) {
    const link = `${window.location.origin}${window.location.pathname}${linkHash(LINK_KINDS.word, entry.id)}`;
    const text = (await copyText(link)) ? `Tautan ${entry.term} disalin.` : link;
    setLinkNote({ id: entry.id, text });
  }

  // The address names the open word. Closing only clears its own link, because
  // opening another word closes the previous one a moment later.
  function followToggle(event, id) {
    const hash = linkHash(LINK_KINDS.word, id);
    if (event.currentTarget.open) {
      window.history.replaceState(null, "", addressWith(hash));
    } else if (window.location.hash === hash) {
      window.history.replaceState(null, "", addressWith(""));
    }
  }

  return (
    <section className="glossary" id="world" aria-labelledby="glossary-title">
      <div className="glossary__layout">
        <header className="glossary__heading" data-reveal>
          <p className="glossary__eyebrow">Dunia</p>
          <h2 id="glossary-title">Kata-kata yang dibawa angin</h2>
          <p className="glossary__lead">
            {spelledCount(glossary.length)} kata dari jalan menuju gunung. Buka satu, dan dengar maknanya.
          </p>
        </header>

        <div className="glossary__list">
          <div className="glossary__search">
            <label htmlFor="glossary-query">
              Cari kata <kbd className="glossary__key" aria-hidden="true">/</kbd>
            </label>
            <input
              ref={field}
              id="glossary-query"
              type="search"
              autoComplete="off"
              spellCheck={false}
              placeholder="Misalnya: ronin"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== "Escape" || !query) return;
                event.preventDefault();
                setQuery("");
              }}
            />
          </div>

          <p className="glossary__count" role="status">
            {query.trim() ? `${matches.length} dari ${glossary.length} kata cocok.` : ""}
          </p>

          {matches.length === 0 && (
            <div className="glossary__empty">
              <p>Tidak ada kata yang cocok dengan pencarian itu.</p>
              <button type="button" onClick={() => setQuery("")}>
                Tampilkan semua kata
              </button>
            </div>
          )}

          {matches.map((entry) => (
            <details className="glossary__item" id={`kata-${entry.id}`} key={entry.id} name="kage-glossary" onToggle={(event) => followToggle(event, entry.id)}>
              <summary className="glossary__summary">
                <span className="glossary__index" aria-hidden="true">
                  {String(glossary.indexOf(entry) + 1).padStart(2, "0")}
                </span>
                <h3 className="glossary__term">{entry.term}</h3>
                <span className="glossary__kanji" lang="ja" aria-hidden="true">
                  {entry.kanji}
                </span>
                <span className="glossary__marker" aria-hidden="true" />
              </summary>
              <div className="glossary__body">
                <p className="glossary__romaji">
                  <span lang="ja">{entry.kanji}</span>
                  <span className="glossary__sep" aria-hidden="true">
                    {" "}
                    ·{" "}
                  </span>
                  <i lang="ja-Latn">{entry.romaji}</i>
                </p>
                <p className="glossary__meaning">{entry.meaning}</p>
                <SeenIn entry={entry} onOpen={onOpen} />
                <div className="glossary__share">
                  <button className="glossary__link" type="button" onClick={() => copyWordLink(entry)}>
                    Salin tautan kata
                  </button>
                  <p className="glossary__link-note" role="status">
                    {linkNote.id === entry.id ? linkNote.text : ""}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
