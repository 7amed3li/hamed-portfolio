import { Fragment, type ReactNode } from "react";
import { InlineCode } from "./codeText";

const FENCE = "```";

/**
 * Data-driven prose (pull request stories, case studies) is stored as
 * plain strings. Two lightweight markup conventions give it the same
 * code rendering as MDX content, at the renderer level:
 *
 * - `code` segments inside a paragraph render as isolated LTR chips
 *   (see InlineCode in ./codeText).
 * - A paragraph that consists of a single ``` fenced segment renders
 *   as its own LTR code block, so long expressions never sit crammed
 *   inside a sentence.
 *
 * Strings without backticks render exactly as before: plain text.
 */
export function isCodeBlockParagraph(text: string): boolean {
  const trimmed = text.trim();
  return (
    trimmed.startsWith(FENCE) &&
    trimmed.endsWith(FENCE) &&
    trimmed.length > FENCE.length * 2
  );
}

export function CodeBlockParagraph({ text }: { text: string }) {
  const inner = text
    .trim()
    .slice(FENCE.length, -FENCE.length)
    .replace(/^\n+|\n+$/g, "");
  return (
    <div
      dir="ltr"
      className="overflow-x-auto rounded-lg border border-border bg-surface-2 px-4 py-3 text-left"
    >
      <pre className="font-mono text-sm leading-relaxed">
        <code>{inner}</code>
      </pre>
    </div>
  );
}

export function RichText({ text }: { text: string }): ReactNode {
  if (!text.includes("`")) return text;
  const parts = text.split("`");
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <InlineCode key={i}>{part}</InlineCode>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}
