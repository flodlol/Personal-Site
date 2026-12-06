"use client";

import { useEffect, useState } from "react";
import { Star } from "@phosphor-icons/react";
import styles from "../../styles/pages/site.module.css";

// Star counts only show once a repo has more than this many stars.
const MIN_STARS_SHOWN = 10;

function formatStars(stars: number) {
  return new Intl.NumberFormat("en-US").format(stars);
}

export default function RepoStars({
  repo,
  className,
  wrapperClassName,
}: {
  repo: string;
  className?: string;
  /** Optional element around the badge, rendered only when the badge is. */
  wrapperClassName?: string;
}) {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const response = await fetch(
          `/api/github/stars?repo=${encodeURIComponent(repo)}`,
          { signal: controller.signal },
        );
        if (!response.ok) {
          setStars(null);
          return;
        }
        const data: unknown = await response.json();
        if (
          typeof data === "object" &&
          data !== null &&
          "stars" in data &&
          typeof (data as { stars?: unknown }).stars === "number"
        ) {
          setStars((data as { stars: number }).stars);
          return;
        }
        setStars(null);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setStars(null);
      }
    };
    load();
    return () => controller.abort();
  }, [repo]);

  if (stars === null || stars <= MIN_STARS_SHOWN) return null;

  const badge = (
    <span
      className={`${styles.repoStars}${className ? ` ${className}` : ""}`}
      aria-label={`${formatStars(stars)} stars`}
    >
      <Star size={12} weight="regular" aria-hidden="true" />
      <span>{formatStars(stars)}</span>
    </span>
  );

  return wrapperClassName ? (
    <span className={wrapperClassName}>{badge}</span>
  ) : (
    badge
  );
}
