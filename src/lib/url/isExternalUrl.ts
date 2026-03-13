/**
 * Returns true when the URL points to an external host (i.e. starts with
 * `http://`, `https://`, or a protocol-relative `//` prefix).
 * Internal paths such as `/about`, `./page`, or `#section` return false.
 */
export function isExternalUrl(href: string): boolean {
  return /^(https?:)?\/\//.test(href);
}
