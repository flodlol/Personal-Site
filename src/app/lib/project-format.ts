import type { Project } from "../content/projects";

/** "October 2025 - Now" -> "2025 – now", "Nov 2026 - Dec 2026" -> "2026". */
export function formatYears(period?: string) {
  if (!period) return "";
  const years = period.match(/\d{4}/g) ?? [];
  const first = years[0] ?? "";
  const last = years[years.length - 1] ?? first;
  if (/now/i.test(period)) return `${first} – now`;
  return first === last ? first : `${first} – ${last}`;
}

/** "December 2024 - February 2025" -> "December 2024 – February 2025". */
export function formatPeriod(period?: string) {
  return period ? period.replace(/\s+-\s+/g, " – ") : "";
}

export function formatStack(stack?: Project["stack"]) {
  if (!stack) return "";
  return Array.isArray(stack) ? stack.join(" · ") : stack.replace(/\s\+\s/g, " · ");
}

/** "https://github.com/flodlol/x" -> "GitHub", other hosts stay as-is. */
export function formatLinkLabel(link: { href: string; label: string }) {
  try {
    const host = new URL(link.href).hostname.replace(/^www\./, "");
    return host === "github.com" ? "GitHub" : host;
  } catch {
    return link.label;
  }
}

export function projectLinks(project: Project) {
  const links = [...(project.link ? [project.link] : []), ...(project.links ?? [])];
  const seen = new Set<string>();
  return links.filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
}
