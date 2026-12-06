import type { ReactNode } from "react";
import site from "../../styles/pages/site.module.css";

function isSafeHref(href: string) {
  if (href.startsWith("/")) return true;
  try {
    const url = new URL(href);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/** Markdown-style [label](href) links inside a chunk of story text. */
function renderLinks(chunk: string, keyPrefix: string) {
  const parts: ReactNode[] = [];
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null = null;

  while ((match = linkRegex.exec(chunk))) {
    const [full, label, href] = match;
    if (match.index > last) parts.push(chunk.slice(last, match.index));
    if (label && href && isSafeHref(href)) {
      const internal = href.startsWith("/");
      parts.push(
        <a
          key={`${keyPrefix}-${match.index}`}
          className={site.link}
          href={href}
          target={internal ? undefined : "_blank"}
          rel={internal ? undefined : "noopener noreferrer"}
        >
          {label}
        </a>,
      );
    } else {
      parts.push(full);
    }
    last = match.index + full.length;
  }

  if (last < chunk.length) parts.push(chunk.slice(last));
  return parts;
}

/** Story paragraph text: `code` spans and [links](https://…). */
export function renderStoryText(text: string) {
  const nodes: ReactNode[] = [];
  const codeRegex = /`([^`]+)`/g;
  let last = 0;
  let match: RegExpExecArray | null = null;

  while ((match = codeRegex.exec(text))) {
    const [full, code] = match;
    if (match.index > last) {
      nodes.push(...renderLinks(text.slice(last, match.index), `t${last}`));
    }
    nodes.push(
      <code key={`code-${match.index}`} className={site.code}>
        {code}
      </code>,
    );
    last = match.index + full.length;
  }

  if (last < text.length) nodes.push(...renderLinks(text.slice(last), `t${last}`));
  return nodes;
}
