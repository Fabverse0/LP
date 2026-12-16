import React, { useCallback, useEffect, useRef, useState } from "react";
import { LINK_KINDS, addressWith, linkHash, readHash } from "./content/links.js";
import HeroScene from "./components/HeroScene.jsx";
import ChapterReader from "./components/ChapterReader.jsx";
import Characters from "./components/Characters.jsx";
import QuoteMarquee from "./components/QuoteMarquee.jsx";
import Glossary from "./components/Glossary.jsx";
import JourneyMap from "./components/JourneyMap.jsx";
import EmberField from "./components/EmberField.jsx";
import IntroCurtain from "./components/IntroCurtain.jsx";
import FilmGrain from "./components/FilmGrain.jsx";
import AmbientSound from "./components/AmbientSound.jsx";
import Gallery from "./components/Gallery.jsx";
import ChapterIndex from "./components/ChapterIndex.jsx";
import SunEclipse from "./components/SunEclipse.jsx";
import Storyboard from "./components/Storyboard.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import { artworkImage } from "./content/artwork.js";
import { jumpKeys, navLinks, shortcuts } from "./content/navigation.js";
import ScrollProgress from "./components/ScrollProgress.jsx";
import BackToTop from "./components/BackToTop.jsx";
import Newsletter from "./components/Newsletter.jsx";
import KeyboardHelp from "./components/KeyboardHelp.jsx";
import {
  LAST_CHAPTER_EVENT,
  availableChapters,
  chapters,
  getChapter,
  readingMinutes,
  readLastChapterId,
  storyComplete,
} from "./content/chapters.js";

const hours = [
  {
    id: "dusk",
    label: "Senja",
    description: "Merah terakhir masih tertahan di atas ladang.",
  },
  {
    id: "ember",
    label: "Sisa bara",
    description: "Bara di cakrawala membuat rumput tampak menyala.",
  },
  {
    id: "night",
    label: "Malam",
    description: "Langit mendingin. Jalan di depan berwarna biru.",
  },
];

function useSectionReveal() {
  useEffect(() => {
    const page = document.documentElement;
    const targets = [...document.querySelectorAll("[data-reveal]")];
    page.classList.add("has-js");

    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return () => page.classList.remove("has-js");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -4% 0px" },
    );

    targets.forEach((target, index) => {
      target.style.setProperty("--reveal-delay", `${(index % 3) * 75}ms`);
      observer.observe(target);
    });

    // A jump (End key, anchor, fast fling) can carry an element past the
    // viewport without it ever intersecting. Reveal anything already above.
    let frame = 0;
    const revealPassed = () => {
      frame = 0;
      targets.forEach((target) => {
        if (!target.classList.contains("is-visible") && target.getBoundingClientRect().top < 0) {
          target.classList.add("is-visible");
          observer.unobserve(target);
        }
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(revealPassed);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      observer.disconnect();
      page.classList.remove("has-js");
    };
  }, []);
}

const HOUR_KEY = "kage:hour";

function readStoredHour() {
  try {
    const stored = window.localStorage.getItem(HOUR_KEY);
    return hours.some((hour) => hour.id === stored) ? stored : "dusk";
  } catch {
    return "dusk";
  }
}

function usePersistentHour() {
  const [activeHour, setActiveHour] = useState(readStoredHour);

  useEffect(() => {
    try {
      window.localStorage.setItem(HOUR_KEY, activeHour);
    } catch {
      // Storage can be blocked; the choice simply lasts for this visit.
    }
  }, [activeHour]);

  return [activeHour, setActiveHour];
}

function isTypingTarget(target) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
  );
}

function usePageShortcuts({ onHour, onRead, disabled }) {
  useEffect(() => {
    if (disabled) return undefined;

    function handleKey(event) {
      if (event.metaKey || event.ctrlKey || event.altKey || isTypingTarget(event.target)) return;
      // The help dialog and the gallery lightbox are modal; keys stay inside them.
      if (document.querySelector("dialog[open]")) return;
      const hourIndex = ["1", "2", "3"].indexOf(event.key);
      if (hourIndex !== -1) {
        onHour(hours[hourIndex].id);
      } else if (event.key.toLowerCase() === "r") {
        event.preventDefault();
        onRead();
      } else if (!event.shiftKey && jumpKeys[event.key.toLowerCase()]) {
        // Smooth or instant movement comes from the page's scroll-behavior rule.
        document.getElementById(jumpKeys[event.key.toLowerCase()])?.scrollIntoView();
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onHour, onRead, disabled]);
}

function HourWipe({ hour }) {
  const [wipe, setWipe] = useState(null);
  const firstHour = React.useRef(hour);

  useEffect(() => {
    if (hour === firstHour.current && wipe === null) return;
    setWipe((count) => (count ?? 0) + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hour]);

  if (wipe === null) return null;
  return <span key={wipe} className="hour-wipe" aria-hidden="true" />;
}

function readIntroDelay() {
  try {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The intro curtain only plays once per session; time the title to its lift.
    return reduced || window.sessionStorage.getItem("kage:intro-seen") === "1" ? 150 : 1650;
  } catch {
    return 150;
  }
}

function SplitWord({ word, offset }) {
  return (
    <span className="split-word" aria-hidden="true">
      {[...word].map((letter, index) => (
        <span className="split-word__mask" key={`${letter}-${index}`}>
          <span className="split-word__letter" style={{ "--i": offset + index }}>
            {letter}
          </span>
        </span>
      ))}
    </span>
  );
}

const THEME_COLORS = { dusk: "#0b1118", ember: "#2c2528", night: "#07151f" };

function useThemeColor(hour) {
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLORS[hour] ?? THEME_COLORS.dusk);
  }, [hour]);
}

const totalMinutes = availableChapters.reduce((sum, chapter) => sum + readingMinutes(chapter), 0);

// Leaving the reader for a character or a word. This runs after the reader has
// cleared its own address, so the new link is the one that stays.
function useVisit(readerOpen, closeReader) {
  const pending = useRef("");

  useEffect(() => {
    if (readerOpen || !pending.current) return;
    window.history.replaceState(null, "", addressWith(pending.current));
    pending.current = "";
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }, [readerOpen]);

  return useCallback((kind, id) => {
    pending.current = linkHash(kind, id);
    closeReader();
  }, [closeReader]);
}

function useChapterLink(readerOpen, chapterId, openChapter) {
  // A shared link like /#baca/sungai-yang-sama opens that chapter on arrival.
  useEffect(() => {
    function openFromHash() {
      const id = readHash(window.location.hash, LINK_KINDS.read);
      const chapter = id ? getChapter(id) : null;
      if (chapter?.status === "available") openChapter(chapter.id);
    }

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [openChapter]);

  // While reading, the address bar points at the chapter so it can be copied.
  useEffect(() => {
    if (!readerOpen) return undefined;
    const chapter = getChapter(chapterId ?? "jalan-tanpa-tuan");
    if (!chapter) return undefined;
    window.history.replaceState(null, "", addressWith(linkHash(LINK_KINDS.read, chapter.id)));
    return () => {
      window.history.replaceState(null, "", addressWith(""));
    };
  }, [readerOpen, chapterId]);
}

const BASE_TITLE = "Kage: The Last Light";

function useReadingTitle(readerOpen, chapterId) {
  useEffect(() => {
    if (!readerOpen) return undefined;
    const chapter = getChapter(chapterId ?? "jalan-tanpa-tuan");
    if (chapter) document.title = `${chapter.title} · Kage`;
    return () => {
      document.title = BASE_TITLE;
    };
  }, [readerOpen, chapterId]);
}

function useHasTrail() {
  const [hasTrail, setHasTrail] = useState(false);

  useEffect(() => {
    const sync = () => setHasTrail(Boolean(readLastChapterId()));
    sync();
    window.addEventListener(LAST_CHAPTER_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(LAST_CHAPTER_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return hasTrail;
}

function ArrowMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" fill="none">
      <path d="M9 31 31 9M11 9h20v20" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

function App() {
  const [activeHour, setActiveHour] = usePersistentHour();
  const [readerOpen, setReaderOpen] = useState(false);
  const selectedHour = hours.find((hour) => hour.id === activeHour) ?? hours[0];
  const [introDelay] = useState(readIntroDelay);
  const [readerChapter, setReaderChapter] = useState(undefined);
  const openReader = useCallback(() => {
    setReaderChapter(readLastChapterId() ?? undefined);
    setReaderOpen(true);
  }, []);
  const openChapter = useCallback((chapterId) => {
    setReaderChapter(chapterId);
    setReaderOpen(true);
  }, []);

  const closeReader = useCallback(() => setReaderOpen(false), []);

  useSectionReveal();
  const hasTrail = useHasTrail();
  useThemeColor(activeHour);
  useReadingTitle(readerOpen, readerChapter);
  useChapterLink(readerOpen, readerChapter, openChapter);
  const visit = useVisit(readerOpen, closeReader);
  usePageShortcuts({
    onHour: setActiveHour,
    onRead: openReader,
    disabled: readerOpen,
  });

  return (
    <div className="site-shell" data-hour={activeHour}>
      <IntroCurtain />
      <ScrollProgress />
      <HourWipe hour={activeHour} />
      <a className="skip-link" href="#main">
        Langsung ke konten
      </a>

      <SiteHeader
        links={navLinks}
        onRead={openReader}
        readLabel={hasTrail ? "Lanjutkan" : "Baca"}
        readControls="chapter-reader"
      />

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <HeroScene />
          <EmberField hour={activeHour} />
          <span className="hero__kanji" lang="ja" aria-hidden="true">
            影
          </span>
          <div className="hero__copy">
            <h1
              className="hero__title hero__title--split"
              id="hero-title"
              aria-label="Sisa senja"
              style={{ "--intro-delay": `${introDelay}ms` }}
            >
              <SplitWord word="Sisa" offset={0} />
              <SplitWord word="senja" offset={4} />
            </h1>
            <p className="hero__description" data-reveal>
              Kisah fiktif seorang ronin di bawah matahari merah.
            </p>
            <div className="hero-hours" role="group" aria-label="Pilih suasana halaman">
              {hours.map((hour) => (
                <button
                  type="button"
                  key={hour.id}
                  aria-pressed={activeHour === hour.id}
                  onClick={() => setActiveHour(hour.id)}
                >
                  {hour.label}
                </button>
              ))}
            </div>
            <button
              className="hero__cta"
              type="button"
              onClick={openReader}
              aria-haspopup="dialog"
              aria-controls="chapter-reader"
            >
              {hasTrail ? "Lanjutkan membaca" : "Mulai membaca"} <ArrowMark />
            </button>
          </div>
          <p className="hero__meta">
            <span>
              {storyComplete()
                ? `Tamat dalam ${chapters.length} bab`
                : `${availableChapters.length} dari ${chapters.length} bab terbuka`}
            </span>
            <span>{totalMinutes} menit baca</span>
          </p>
          <a className="hero__cue" href="#story" aria-label="Gulir ke kisah">
            <span>Gulir</span>
            <span className="hero__cue-line" aria-hidden="true" />
          </a>
        </section>

        <section className="story chapter" id="story" aria-labelledby="story-title">
          <div className="story__layout">
            <div className="story__heading">
              <h2 id="story-title" data-reveal>
                Jalan tanpa tuan
              </h2>
              <p className="story__lead" data-reveal>
                Senja menyisakan satu jalan di hadapan seorang ronin.
              </p>
            </div>

            <div
              className="story__art"
              role="img"
              aria-label="Siluet ronin di antara rumput gelap, menghadap matahari merah."
              data-reveal
            >
              <img loading="lazy" decoding="async" className="story__art-image" {...artworkImage("ronin", "(max-width: 680px) 770px, 1130px")} alt="" aria-hidden="true" />
            </div>

            <div className="story__narrative">
              <p data-reveal>
                Ia tiba di tepi ladang saat matahari tinggal merah di cakrawala. Rumput gelap
                menutup jejaknya, sementara gunung di depan perlahan larut ke dalam kabut.
              </p>
              <p data-reveal>
                Tak ada panji yang menunggu. Tak ada suara yang memanggilnya pulang. Yang tersisa
                hanya jalan di hadapan dan keputusan untuk terus melangkah.
              </p>
              <button
                className="story__read"
                type="button"
                onClick={() => openChapter("jalan-tanpa-tuan")}
                aria-haspopup="dialog"
                aria-controls="chapter-reader"
              >
                Baca bab pertama <ArrowMark />
              </button>
            </div>
            <p className="story__aside" data-reveal>
              Sosok kecil. Cakrawala yang luas.
            </p>
          </div>
        </section>

        <SunEclipse />

        <ChapterIndex onOpen={openChapter} readerOpen={readerOpen} />

        <section className="hour chapter" id="hour" aria-labelledby="hour-title">
          <div className="hour__layout">
            <div className="hour__copy">
              <h2 id="hour-title" data-reveal>
                Ubah suasana
              </h2>
              <p className="hour__lead" data-reveal>
                Pilih suasana untuk seluruh perjalanan.
              </p>
              <p className="hour__detail" aria-live="polite" aria-atomic="true">
                {selectedHour.description}
              </p>

              <p className="hour__keys">
                Di papan ketik, tekan <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> untuk berganti.
              </p>

              <div className="hour-index" role="group" aria-label="Pilih waktu pada adegan">
                {hours.map((hour) => (
                  <button
                    className={`hour-index__item${activeHour === hour.id ? " is-active" : ""}`}
                    type="button"
                    aria-pressed={activeHour === hour.id}
                    key={hour.id}
                    onClick={() => setActiveHour(hour.id)}
                  >
                    <span className="hour-index__label">{hour.label}</span>
                    <img loading="lazy" decoding="async"
                      className="hour-index__preview"
                      {...artworkImage("ronin", "112vw")}
                      alt=""
                      data-hour={hour.id}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="hour__visual" data-reveal>
              <figure className={`hour-preview hour-preview--${activeHour}`}>
                <img loading="lazy" decoding="async" className="hour-preview__image" {...artworkImage("ronin", "(max-width: 880px) 90vw, 70vw")} alt="" aria-hidden="true" />
                <span className="hour-preview__caption">{selectedHour.label}</span>
              </figure>
              <p className="hour__credit">Satu artwork, tiga suasana warna.</p>
            </div>
          </div>
        </section>

        <Characters onOpen={openChapter} />

        <QuoteMarquee />

        <Glossary onOpen={openChapter} />

        <Storyboard />

        <JourneyMap onOpen={openChapter} />

        <Newsletter />

        <Gallery />

        <button
          className="closing-band"
          type="button"
          onClick={openReader}
          aria-label="Baca bab pertama: Jalan tanpa tuan"
          aria-haspopup="dialog"
          aria-controls="chapter-reader"
        >
          <span className="closing-band__note" data-reveal>
            Kembali ke jalan yang sama.
          </span>
          <span className="closing-band__arrow" data-reveal>
            <ArrowMark />
          </span>
          <img loading="lazy" decoding="async"
            className="closing-band__still"
            src="/images/kage-ronin-1920.webp"
            alt="Cakrawala merah dan siluet ronin, dipotong lebih dekat."
            data-reveal
          />
          <span className="closing-band__word" data-text="Baca" data-reveal>
            <span className="closing-band__word-base">Baca</span>
            <span className="closing-band__slash" aria-hidden="true" />
          </span>
        </button>
      </main>

      <footer className="site-footer" id="ending">
        <div className="site-footer__top">
          <p className="site-footer__note" data-reveal>
            Kisah visual fiktif, dibangun dari satu gambar.
          </p>
          <img loading="lazy" decoding="async"
            className="site-footer__still"
            src="/images/kage-ronin-1920.webp"
            alt=""
            aria-hidden="true"
            data-reveal
          />
          <nav className="footer-nav" aria-label="Navigasi penutup" data-reveal>
            {navLinks.map((link) => (
              <a href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
            <a href="#hour">Suasana</a>
            <a href="#join">Kabari aku</a>
          </nav>
        </div>
        <div className="site-footer__bottom">
          <h2 className="site-footer__wordmark" data-reveal>
            KAGE
          </h2>
          <a
            className="site-footer__return"
            href="#top"
            aria-label="Kembali ke awal halaman"
            data-reveal
          >
            <span>Kembali ke awal</span>
            <ArrowMark />
          </a>
        </div>
        <p className="site-footer__credit">
          © 2026 Kage. Kisah dan tokohnya fiktif. Dibangun dengan React dan Vite.
        </p>
      </footer>
      <BackToTop />
      <KeyboardHelp shortcuts={shortcuts} />
      <FilmGrain />
      <AmbientSound />
      <ChapterReader
        isOpen={readerOpen}
        onClose={closeReader}
        onVisit={visit}
        atmosphere={selectedHour.label}
        chapterId={readerChapter}
        onChapterChange={setReaderChapter}
      />
    </div>
  );
}

export default App;
