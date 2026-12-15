/**
 * Widow control: joins the last two words of a string with a non-breaking
 * space, so a sentence never ends with one word alone on its last line
 * ("…how applying / felt."). Stephen's rule, 15 Dec 2026: no widows, ever.
 *
 * Belt and braces with CSS: the CRISP page also sets `text-wrap: balance` on
 * headings and `text-wrap: pretty` on running copy (see `crisp.css`). Those
 * are better when the browser supports them, but `pretty` is not universal,
 * and neither helps text a component sizes by hand. The non-breaking space
 * works everywhere and reads identically, so quotes stay verbatim.
 *
 * Only the LAST space is touched, and only when the final word is short
 * enough that pulling its neighbour down can't leave a ragged gap: a final
 * word over 14 characters is left alone.
 */
const NBSP = " ";
const MAX_LAST_WORD = 14;

export const noWidow = (text: string): string => {
  const trimmed = text.replace(/\s+$/, "");
  const i = trimmed.lastIndexOf(" ");
  if (i <= 0) return text;
  const last = trimmed.slice(i + 1);
  if (last.length > MAX_LAST_WORD) return text;
  return `${trimmed.slice(0, i)}${NBSP}${last}${text.slice(trimmed.length)}`;
};

/**
 * Applies `noWidow` to every string in a content object, deep, keeping its
 * type. Use it on a whole content module's export so no string can slip
 * through. Strings without a space (hrefs, image paths, labels of one word)
 * come back unchanged.
 */
export const unwidow = <T>(value: T): T => {
  if (typeof value === "string") return noWidow(value) as T;
  if (Array.isArray(value)) return value.map((v) => unwidow(v)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, unwidow(v)]),
    ) as T;
  }
  return value;
};
