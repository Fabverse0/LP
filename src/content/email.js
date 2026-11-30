const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;

/** Returns the message to show for a bad address, or an empty string when it is fine. */
export function validateEmail(value) {
  const email = value.trim();
  if (!email) return "Tulis alamat surelmu dulu.";
  if (!EMAIL_PATTERN.test(email)) return "Alamat surel belum lengkap. Contoh: nama@domain.com";
  return "";
}
