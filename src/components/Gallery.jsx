import React, { useEffect, useRef, useState } from "react";
import { frameForKey, frameNumber, frames } from "../content/gallery.js";
import { copyText } from "../content/clipboard.js";
import { LINK_KINDS, addressWith, linkHash, readHash } from "../content/links.js";
import { spelledCount } from "../content/numbers.js";
import "./Gallery.css";

export function FrameImage({ frame, className, loading = "lazy" }) {
  return (
    <img
      className={className}
      src={frame.src}
      alt=""
      width="3840"
      height="2160"
      loading={loading}
      decoding="async"
      style={{ "--gallery-focus": frame.focus, "--gallery-zoom": frame.zoom }}
    />
  );
}

const SWIPE_DISTANCE = 48;

const aspectRatio = (aspect) => {
  const [width, height] = aspect.split("/").map(Number);
  return width / height;
};

function Lightbox({ index, onNavigate, onClose, returnFocus }) {
  const dialog = useRef(null);
  const swipe = useRef(null);
  const isOpen = index !== null;
  const frame = isOpen ? frames[index] : null;
  const [linkNote, setLinkNote] = useState("");

  useEffect(() => setLinkNote(""), [index]);

  async function copyFrameLink() {
    const link = `${window.location.origin}${window.location.pathname}${linkHash(LINK_KINDS.frame, frame.id)}`;
    setLinkNote((await copyText(link)) ? "Tautan bingkai disalin." : link);
  }

  useEffect(() => {
    if (!isOpen) return undefined;
    const element = dialog.current;
    // Safari does not focus buttons on click, so the opener is passed in explicitly.
    const trigger = returnFocus.current ?? document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!element.open) element.showModal();

    return () => {
      if (element.open) element.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  function step(direction) {
    onNavigate((index + direction + frames.length) % frames.length);
  }

  function onKeyDown(event) {
    // Modified arrows belong to the browser, such as Alt + Left for "back".
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = frameForKey(event.key, index);
    if (target === null) return;
    event.preventDefault();
    onNavigate(target);
  }

  function onPointerDown(event) {
    if (event.pointerType === "mouse") return;
    swipe.current = { x: event.clientX, y: event.clientY };
  }

  function onPointerUp(event) {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy) * 1.4) {
      step(dx < 0 ? 1 : -1);
    }
  }

  return (
    <dialog
      ref={dialog}
      className="gallery-lightbox"
      aria-labelledby={frame ? "gallery-lightbox-caption" : undefined}
      onKeyDown={onKeyDown}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // A click on the backdrop lands on the <dialog> element itself.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {frame && (
        <div className="gallery-lightbox__body">
          <header className="gallery-lightbox__bar">
            <span className="gallery-lightbox__count">
              {frameNumber(index)} <span aria-hidden="true">/</span>
              <span className="gallery-lightbox__sr"> dari </span> {frameNumber(frames.length - 1)}
            </span>
            <button className="gallery-lightbox__close" type="button" onClick={onClose} autoFocus>
              Tutup
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.2" />
              </svg>
            </button>
          </header>

          <figure className="gallery-lightbox__figure">
            <div
              className="gallery-lightbox__frame"
              style={{ aspectRatio: frame.aspect, "--gallery-ratio": aspectRatio(frame.aspect) }}
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => { swipe.current = null; }}
            >
              <FrameImage
                key={frame.id}
                frame={frame}
                className="gallery__image gallery-lightbox__image"
                loading="eager"
              />
            </div>
            <figcaption
              id="gallery-lightbox-caption"
              className="gallery-lightbox__caption"
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="gallery__number">{frame.label}</span>
              <span>{frame.caption}</span>
            </figcaption>
            <div className="gallery-lightbox__share">
              <button className="gallery-lightbox__link" type="button" onClick={copyFrameLink}>
                Salin tautan bingkai
              </button>
              <p className="gallery-lightbox__link-note" role="status">{linkNote}</p>
            </div>
          </figure>

          <div className="gallery-lightbox__picker" role="group" aria-label="Pilih bingkai">
            {frames.map((option, position) => (
              <button
                key={option.id}
                type="button"
                className="gallery-lightbox__pick"
                aria-current={position === index ? "true" : undefined}
                aria-label={`Bingkai ${frameNumber(position)}: ${option.label}`}
                onClick={() => onNavigate(position)}
              >
                {frameNumber(position)}
              </button>
            ))}
          </div>

          <nav className="gallery-lightbox__nav" aria-label="Navigasi bingkai">
            <button type="button" className="gallery-lightbox__step" onClick={() => step(-1)}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M20 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.2" />
              </svg>
              Sebelumnya
            </button>
            <button type="button" className="gallery-lightbox__step" onClick={() => step(1)}>
              Berikutnya
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" />
              </svg>
            </button>
          </nav>
        </div>
      )}
    </dialog>
  );
}

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);
  const opener = useRef(null);

  // A shared link like /#bingkai/gunung opens that frame.
  useEffect(() => {
    function openFromHash() {
      const id = readHash(window.location.hash, LINK_KINDS.frame);
      const index = frames.findIndex((frame) => frame.id === id);
      if (index !== -1) setOpenIndex(index);
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  // The address follows the open frame, and loses it again on close.
  useEffect(() => {
    if (openIndex !== null) {
      window.history.replaceState(null, "", addressWith(linkHash(LINK_KINDS.frame, frames[openIndex].id)));
    } else if (readHash(window.location.hash, LINK_KINDS.frame)) {
      window.history.replaceState(null, "", addressWith(""));
    }
  }, [openIndex]);

  return (
    <section id="gallery" className="gallery" aria-labelledby="gallery-title">
      <div className="gallery__inner">
        <header className="gallery__header">
          <h2 id="gallery-title" className="gallery__title">Bingkai</h2>
          <p className="gallery__lead">
            {spelledCount(frames.length)} potongan dari satu senja. Dekati matahari, rumput, dan punggung
            seorang ronin yang tidak pernah menoleh.
          </p>
        </header>

        <ol className="gallery__grid">
          {frames.map((frame, index) => (
            <li
              key={frame.id}
              className={`gallery__item gallery__item--${frame.id}`}
            >
              <figure className="gallery__figure">
                <button
                  type="button"
                  className="gallery__frame"
                  style={{ aspectRatio: frame.aspect }}
                  aria-haspopup="dialog"
                  aria-label={`Buka bingkai ${frameNumber(index)}: ${frame.label}`}
                  onClick={(event) => {
                    opener.current = event.currentTarget;
                    setOpenIndex(index);
                  }}
                >
                  <FrameImage frame={frame} className="gallery__image" />
                </button>
                <figcaption className="gallery__caption">
                  <span className="gallery__number">{frameNumber(index)}</span>
                  <span className="gallery__text">{frame.caption}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </div>

      <Lightbox
        index={openIndex}
        onNavigate={setOpenIndex}
        onClose={() => setOpenIndex(null)}
        returnFocus={opener}
      />
    </section>
  );
}
