// Setiap karya punya varian 1280px dan 1920px (scripts/resize-artwork.py).
// Peramban memilih yang terkecil yang masih tajam untuk lebar tampilnya.
const SOURCES = {
  ronin: { full: "/images/kage-ronin-4k.webp", stem: "/images/kage-ronin" },
  landscape: { full: "/images/kage-landscape-4k.webp", stem: "/images/kage-landscape" },
  roninLayer: { full: "/images/kage-ronin-layer.webp", stem: "/images/kage-ronin-layer" },
  grassLayer: { full: "/images/kage-grass-layer.webp", stem: "/images/kage-grass-layer" },
};

/** Props for an <img>: spread them before any other source attribute. */
export function artworkImage(name, sizes) {
  const { full, stem } = SOURCES[name];
  return {
    sizes,
    srcSet: `${stem}-1280.webp 1280w, ${stem}-1920.webp 1920w, ${full} 3840w`,
    src: full,
  };
}

/** Same as artworkImage, for data that stores the full-size path. */
export function artworkByPath(path, sizes) {
  const name = Object.keys(SOURCES).find((key) => SOURCES[key].full === path);
  return name ? artworkImage(name, sizes) : { src: path };
}
