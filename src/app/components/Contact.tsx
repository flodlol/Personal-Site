"use client";

import { useEffect, useRef, useState } from "react";
import site from "../../styles/pages/site.module.css";

// Stored reversed so neither the address nor the handle appears in the page
// source or the rendered text. They are only put together on click.
const EMAIL = ["moc.duolci", "nameluem.sanoj"];
const DISCORD = "sasnojsanoj@";

const unreverse = (value: string) => value.split("").reverse().join("");

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
  }
}

/** "email": opens the mail app with the address assembled on click. */
export function EmailButton() {
  return (
    <button
      type="button"
      className={site.inlineButton}
      onClick={() => {
        const [domain, user] = EMAIL.map(unreverse);
        window.location.href = `mailto:${user}@${domain}`;
      }}
    >
      email
    </button>
  );
}

/** Copies the Discord handle on click and says so for a moment. */
export function DiscordButton() {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timeout.current) window.clearTimeout(timeout.current);
    },
    [],
  );

  return (
    <button
      type="button"
      className={site.inlineButton}
      onClick={() => {
        void copyText(unreverse(DISCORD));
        setCopied(true);
        if (timeout.current) window.clearTimeout(timeout.current);
        timeout.current = window.setTimeout(() => setCopied(false), 1600);
      }}
    >
      <span aria-live="polite">{copied ? "copied to clipboard" : "copy my handle"}</span>
    </button>
  );
}
