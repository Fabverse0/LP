import React, { useEffect, useRef, useState } from "react";
import {
  availableChapters,
  chapters,
  getChapter,
  readingMinutes,
  markChapterRead,
  readChapterIds,
  readScroll,
  rememberLastChapter,
  saveScroll,
  storyComplete,
} from "../content/chapters.js";
import { artworkImage } from "../content/artwork.js";
import { copyText } from "../content/clipboard.js";
import { LINK_KINDS, linkHash } from "../content/links.js";
import { chapterStatus, remainingMinutes } from "../content/progress.js";
import {
  readReaderTheme,
  readTextSize,
  readerThemes,
  saveReaderTheme,
  stepTextSize,
  storeTextSize,
  textSizes,
} from "../content/preferences.js";
import ChapterCast from "./ChapterCast.jsx";
import "./ChapterReader.css";

const ordinals = ["pertama", "kedua", "ketiga", "keempat", "kelima", "keenam", "ketujuh"];

function ordinal(number) {
  return ordinals[number - 1] ?? `ke-${number}`;
}

function resolveChapterId(id) {
  const chapter = getChapter(id);
  return chapter?.status === "available" ? chapter.id : availableChapters[0].id;
}

function ArrowIcon({ direction }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d={direction === "prev" ? "M20 12H4m6-6-6 6 6 6" : "M4 12h16m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

// Mounted only while open, so the finished marks are read fresh each time.
function Contents({ currentId, onChoose }) {
  const readIds = readChapterIds();
  return (
    <ol>
      {chapters.map((entry) => (
        <li key={entry.id}>
          <button
            type="button"
            disabled={entry.status !== "available"}
            aria-current={entry.id === currentId ? "true" : undefined}
            onClick={() => onChoose(entry)}
          >
            <span>{entry.number}. {entry.title}</span>
            <span className="reader__contents-status">{chapterStatus(entry, readIds)}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}

export default function ChapterReader({
  isOpen,
  onClose,
  onVisit,
  atmosphere,
  chapterId,
  onChapterChange,
}) {
  const dialog = useRef(null);
  const title = useRef(null);
  const navigated = useRef(false);
  const progress = useRef(null);
  const remaining = useRef(null);
  const saveTimer = useRef(0);
  const pendingSave = useRef(null);
  const [copyNote, setCopyNote] = useState("");
  const frame = useRef(0);
  const [currentId, setCurrentId] = useState(() => resolveChapterId(chapterId));
  const [requested, setRequested] = useState(null);
  const [textSize, setTextSize] = useState(readTextSize);
  const [theme, setTheme] = useState(readReaderTheme);
  const [contentsOpen, setContentsOpen] = useState(false);
  const contentsToggle = useRef(null);

  // Sync to the requested chapter while rendering, so effects never see a stale chapter on open.
  const request = isOpen ? chapterId ?? "" : null;
  if (request !== requested) {
    setRequested(request);
    if (isOpen) setCurrentId(resolveChapterId(chapterId));
  }

  const index = availableChapters.findIndex((chapter) => chapter.id === currentId);
  const chapter = availableChapters[index];
  const previous = availableChapters[index - 1];
  const next = availableChapters[index + 1];
  const nextSoon = next ? null : chapters.find((entry) => entry.number === chapter.number + 1);

  useEffect(() => {
    if (!isOpen) return;

    const element = dialog.current;
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    element.scrollTop = 0;

    return () => {
      if (element.open) element.close();
      document.body.style.overflow = previousOverflow;
      navigated.current = false;
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) rememberLastChapter(currentId);
  }, [currentId, isOpen]);

  function flushSave() {
    window.clearTimeout(saveTimer.current);
    pendingSave.current?.();
    pendingSave.current = null;
  }

  function updateProgress() {
    frame.current = 0;
    const element = dialog.current;
    if (!element || !progress.current) return;
    const distance = element.scrollHeight - element.clientHeight;
    const ratio = distance > 0 ? Math.min(1, Math.max(0, element.scrollTop / distance)) : 0;
    progress.current.style.transform = `scaleX(${ratio})`;
    if (remaining.current) {
      const minutes = remainingMinutes(chapter, ratio);
      remaining.current.textContent = minutes ? `Sekitar ${minutes} menit lagi` : "Akhir bab";
    }
    if (distance > 0 && ratio >= 0.92) markChapterRead(currentId);
    if (distance > 0) {
      window.clearTimeout(saveTimer.current);
      pendingSave.current = () => saveScroll(currentId, ratio >= 0.92 ? 0 : ratio);
      saveTimer.current = window.setTimeout(flushSave, 300);
    }
  }

  function scheduleProgress() {
    if (!frame.current) frame.current = requestAnimationFrame(updateProgress);
  }

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      window.clearTimeout(saveTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!isOpen) return;
    const element = dialog.current;
    element.scrollTop = 0;
    if (!navigated.current) {
      // Reopening the same chapter picks up where the reader stopped.
      const saved = readScroll(currentId);
      const distance = element.scrollHeight - element.clientHeight;
      if (saved > 0 && distance > 0) element.scrollTop = saved * distance;
    }
    updateProgress();
    if (navigated.current) {
      title.current?.focus({ preventScroll: true });
      navigated.current = false;
    }
  }, [currentId, isOpen]);

  // Leaving a chapter or closing the reader must not drop a save that is still waiting.
  useEffect(() => flushSave, [currentId, isOpen]);

  useEffect(() => {
    setCopyNote("");
    setContentsOpen(false);
  }, [currentId, isOpen]);

  async function copyChapterLink() {
    const { origin, pathname } = window.location;
    const link = `${origin}${pathname}${linkHash(LINK_KINDS.read, currentId)}`;
    // If every way of copying is refused, show the link so it can be copied by hand.
    setCopyNote((await copyText(link)) ? "Tautan disalin." : link);
  }

  function chooseTextSize(size) {
    setTextSize(size);
    storeTextSize(size);
    scheduleProgress();
  }

  function chooseTheme(id) {
    setTheme(id);
    saveReaderTheme(id);
  }

  function goTo(target) {
    if (!target) return;
    navigated.current = true;
    // Close before the next chapter renders, or its new list starts out open.
    setContentsOpen(false);
    setCurrentId(target.id);
    onChapterChange?.(target.id);
  }

  function chooseFromContents(entry) {
    if (entry.id === currentId) {
      setContentsOpen(false);
      title.current?.focus();
    } else {
      goTo(entry);
    }
  }

  function changeChapterWithKeys(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select"))) {
      return;
    }
    const destination = event.key === "ArrowLeft" ? previous : next;
    if (!destination) return;
    event.preventDefault();
    goTo(destination);
  }

  function changeReadingWithKeys(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key.toLowerCase() === "t" && !event.shiftKey) {
      event.preventDefault();
      setTheme((current) => {
        const index = readerThemes.findIndex((option) => option.id === current);
        const next = readerThemes[(index + 1) % readerThemes.length].id;
        saveReaderTheme(next);
        return next;
      });
      return;
    }
    if (event.key.toLowerCase() === "i" && !event.shiftKey) {
      event.preventDefault();
      setContentsOpen((open) => !open);
      // The list sits under the heading; focusing its toggle brings it into view.
      contentsToggle.current?.focus();
      return;
    }
    const direction = { "-": -1, "+": 1, "=": 1 }[event.key];
    if (!direction) return;
    event.preventDefault();
    // Read the size from state, so presses faster than a render still add up.
    setTextSize((current) => {
      const size = stepTextSize(current, direction);
      storeTextSize(size);
      return size;
    });
    scheduleProgress();
  }

  // Escape backs out one level: the open list first, the reader after that.
  function closeContentsWithEscape(event) {
    if (event.key !== "Escape" || !contentsOpen) return;
    event.preventDefault();
    setContentsOpen(false);
    contentsToggle.current?.focus();
  }

  function handleKeyDown(event) {
    closeContentsWithEscape(event);
    changeReadingWithKeys(event);
    changeChapterWithKeys(event);
    keepFocusInside(event);
  }

  function keepFocusInside(event) {
    if (event.key !== "Tab") return;
    const controls = [...event.currentTarget.querySelectorAll("button:not([disabled]), a[href], [tabindex='0']")]
      .filter((element) => element.getClientRects().length > 0);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  return (
    <dialog
      ref={dialog}
      id="chapter-reader"
      className={`reader reader--text-${textSize} reader--${theme}`}
      aria-labelledby="reader-title"
      aria-describedby="reader-intro"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onScroll={scheduleProgress}
      aria-keyshortcuts="ArrowLeft ArrowRight - + T I"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <header className="reader__bar">
        <span className="reader__progress" aria-hidden="true">
          <span className="reader__progress-fill" ref={progress} />
        </span>
        <span className="reader__brand">Kage</span>
        <div className="reader__sizes" role="group" aria-label="Ukuran teks">
          {textSizes.map((size) => (
            <button
              key={size.id}
              className="reader__size"
              type="button"
              aria-label={size.label}
              aria-pressed={textSize === size.id}
              onClick={() => chooseTextSize(size.id)}
              style={{ "--glyph-scale": size.scale }}
            >
              <span aria-hidden="true">{size.glyph}</span>
            </button>
          ))}
        </div>
        <nav className="reader__nav" aria-label="Navigasi bab">
          <button
            className="reader__step"
            type="button"
            onClick={() => goTo(previous)}
            disabled={!previous}
            aria-label={previous ? `Bab sebelumnya: ${previous.title}` : "Tidak ada bab sebelumnya"}
          >
            <ArrowIcon direction="prev" />
          </button>
          <span className="reader__count">
            {index + 1} / {availableChapters.length}
          </span>
          <button
            className="reader__step"
            type="button"
            onClick={() => goTo(next)}
            disabled={!next}
            aria-label={next ? `Bab berikutnya: ${next.title}` : "Tidak ada bab berikutnya"}
          >
            <ArrowIcon direction="next" />
          </button>
        </nav>
        <button className="reader__close" type="button" onClick={onClose} autoFocus>
          <span className="reader__close-label">Tutup</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      </header>

      <p className="reader__remaining" ref={remaining} />

      <article className="reader__chapter" key={chapter.id}>
        <header className="reader__heading">
          <p className="reader__label">
            Bab {ordinal(chapter.number)} · {readingMinutes(chapter)} menit baca · Kisah fiktif
          </p>
          <h2 id="reader-title" ref={title} tabIndex={-1}>{chapter.title}</h2>
          <p className="reader__intro" id="reader-intro">{chapter.intro}</p>
          <div className="reader__themes" role="group" aria-label="Tema baca">
            {readerThemes.map((option) => (
              <button
                key={option.id}
                className="reader__theme"
                type="button"
                aria-pressed={theme === option.id}
                onClick={() => chooseTheme(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <details
            className="reader__contents"
            open={contentsOpen}
            onToggle={(event) => setContentsOpen(event.currentTarget.open)}
          >
            <summary ref={contentsToggle}>Daftar isi</summary>
            {contentsOpen && <Contents currentId={currentId} onChoose={chooseFromContents} />}
          </details>
        </header>

        <figure className="reader__cover">
          <img
            {...artworkImage("ronin", "(max-width: 680px) 180vw, 1120px")}
            width="3840"
            height="2160"
            alt="Ronin di tengah ladang, menghadap matahari di balik gunung."
          />
          <figcaption>Suasana {atmosphere.toLowerCase()}</figcaption>
        </figure>

        <div className="reader__prose">
          <div className="reader__ornament" lang="ja" aria-hidden="true">
            <span>{chapter.kanji}</span>
          </div>
          {chapter.paragraphs.map((paragraph, position) => (
            <p key={paragraph} className={position === 0 ? "reader__opening" : undefined}>
              {paragraph}
            </p>
          ))}
          <footer className="reader__ending">
            <p>Akhir bab {ordinal(chapter.number)}.</p>
            <ChapterCast chapter={chapter} onVisit={onVisit} />
            <div className="reader__share">
              <button className="reader__copy" type="button" onClick={copyChapterLink}>
                Salin tautan bab
              </button>
              <p className="reader__copy-note" role="status">
                {copyNote}
              </p>
            </div>
            {!next && storyComplete() && (
              <div className="reader__finale">
                <p lang="ja" aria-hidden="true">完</p>
                <p>Tamat. Terima kasih sudah berjalan sampai celah.</p>
                <button type="button" onClick={() => goTo(availableChapters[0])}>
                  Baca dari awal
                </button>
              </div>
            )}
            <div className="reader__pager">
              {previous && (
                <button className="reader__turn reader__turn--prev" type="button" onClick={() => goTo(previous)}>
                  <span className="reader__turn-label">Sebelumnya</span>
                  <span className="reader__turn-title">{previous.title}</span>
                </button>
              )}
              {next ? (
                <button className="reader__turn reader__turn--next" type="button" onClick={() => goTo(next)}>
                  <span className="reader__turn-label">Bab berikutnya</span>
                  <span className="reader__turn-title">{next.title}</span>
                </button>
              ) : nextSoon && (
                <p className="reader__turn reader__turn--soon">
                  <span className="reader__turn-label">Segera</span>
                  <span className="reader__turn-title">{nextSoon.title}</span>
                </p>
              )}
            </div>
            <button className="reader__return" type="button" onClick={onClose}>
              Kembali ke perjalanan
              <span aria-hidden="true">↗</span>
            </button>
          </footer>
        </div>
      </article>
    </dialog>
  );
}
