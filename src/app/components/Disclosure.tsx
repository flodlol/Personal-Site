"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";
import site from "../../styles/pages/site.module.css";

/** A section heading that folds its content open and closed. */
export default function Disclosure({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <>
      <h2 className={site.heading}>
        <button
          type="button"
          className={site.disclosure}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          {title}
          <span className={site.disclosureMark} aria-hidden="true">
            +
          </span>
        </button>
      </h2>
      <div
        id={panelId}
        className={site.disclosurePanel}
        data-open={open ? "true" : undefined}
        inert={!open}
      >
        <div className={site.disclosureInner}>{children}</div>
      </div>
    </>
  );
}
