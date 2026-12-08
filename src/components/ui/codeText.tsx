import { Fragment, type ReactNode } from "react";

/**
 * Inserts <wbr> break opportunities inside a single long code token:
 * after /, ., _ and - delimiters, and before an uppercase letter that
 * follows a lowercase letter or digit (camelCase humps).
 *
 * <wbr> is markup, not a character: it is never included in copied text,
 * so the identifier stays byte-identical when pasted into a terminal or
 * editor. No zero-width characters are ever injected into the text itself.
 */
export function breakLongToken(text: string): ReactNode {
  if (text.length < 20 || /\s/.test(text)) return text;
  const parts = text.split(/(?<=[/._-])|(?<=[a-z0-9])(?=[A-Z])/);
  if (parts.length < 2) return text;
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <wbr />}
      {part}
    </Fragment>
  ));
}

/**
 * Chip styling for inline code in prose. One colour treatment only:
 * a neutral surface chip, emphasis comes from the monospace face itself.
 */
export const inlineCodeChipClassName =
  "font-mono text-[0.875em] rounded-[0.3em] border border-border/60 bg-surface-2 px-[0.35em] py-[0.1em]";

/**
 * An inline code run is an LTR island inside any-direction prose:
 * dir="ltr" carries the semantics (it survives CSS stripping and drives
 * screen-reader voice switching via lang), while the global CSS rule for
 * :not(pre) > code adds direction + unicode-bidi: isolate, which must
 * ship together; either one alone fails on inline boxes.
 */
export function InlineCode({ children }: { children: string }) {
  return (
    <code dir="ltr" lang="en" className={inlineCodeChipClassName}>
      {breakLongToken(children)}
    </code>
  );
}
