"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import site from "../../styles/pages/site.module.css";

const CLOSE_MS = 260;

/** Right-hand drawer for a project. Closing goes back to the page underneath. */
export default function Drawer({
  children,
  labelledBy,
}: {
  children: ReactNode;
  labelledBy: string;
}) {
  const router = useRouter();
  const [closing, setClosing] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const returnFocusRef = useRef<Element | null>(null);

  const close = useCallback(() => {
    if (closing) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setClosing(true);
    window.setTimeout(() => router.back(), reduce ? 0 : CLOSE_MS);
  }, [closing, router]);

  // Lock page scroll, move focus in, and restore it on the way out.
  useEffect(() => {
    // Hand focus back afterwards only for keyboard users, so a mouse click
    // never leaves a focus box on the list.
    const opener = document.activeElement;
    returnFocusRef.current =
      opener instanceof HTMLElement && opener.matches(":focus-visible")
        ? opener
        : null;
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    panelRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      const target = returnFocusRef.current;
      if (target instanceof HTMLElement) target.focus({ preventScroll: true });
      else (document.activeElement as HTMLElement | null)?.blur?.();
      window.getSelection()?.removeAllRanges();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      // Keep Tab inside the drawer.
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close]);

  return (
    <div className={site.drawerRoot} data-closing={closing ? "true" : undefined}>
      <div className={site.drawerScrim} onClick={close} aria-hidden="true" />
      <div
        ref={panelRef}
        className={site.drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
      >
        <div className={site.drawerBar}>
          <button type="button" className={site.drawerClose} onClick={close}>
            Close
          </button>
        </div>
        <div className={site.drawerBody}>{children}</div>
      </div>
    </div>
  );
}
