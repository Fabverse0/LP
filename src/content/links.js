// Tautan dalam alamat: #baca/<bab>, #bingkai/<bingkai>, #tokoh/<tokoh>, #kata/<istilah>.
export const LINK_KINDS = { read: "baca", frame: "bingkai", character: "tokoh", word: "kata" };

const LINK = /^#([a-z]+)\/([a-z0-9-]+)$/;

export function linkHash(kind, id) {
  return `#${kind}/${id}`;
}

/** The id in a hash of the given kind, or null. */
export function readHash(hash, kind) {
  const match = String(hash ?? "").match(LINK);
  return match && match[1] === kind ? match[2] : null;
}

/** The current address with its hash replaced (an empty hash drops it). */
export function addressWith(hash) {
  const { pathname, search } = window.location;
  return `${pathname}${search}${hash}`;
}
