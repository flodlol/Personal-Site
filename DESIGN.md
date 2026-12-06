# flodlol.dev design

<!--
THESIS: One quiet column, like a hobbyist's notebook page: name, a few honest
sentences, a signature, the things he made. Refuses hero banners, cards,
glass, gradients and big headings.
OWN-WORLD: Near-black page, off-white text in three greys, Mona Sans, no
boxes. The hand-drawn signature is the only ornament.
FORM: "Quiet & spacious" (chosen by the user after two rejected directions).
-->

## Rules

- One column, 600px max, left-aligned text, generous vertical space (64px
  between sections, 96px before the footer).
- No cards, borders, shadows, gradients, glows or icons in the lists. Text and
  space do the work. A project's logo appears only on its own page.
- Headings are the same size as body text, in the faint grey. Nothing is
  bigger than 15px except a project page title (22px).
- Clicking a project opens a right-hand drawer (620px, same type and color)
  with title, one-line lead, when / made with / links, then the story with
  screenshots. The URL becomes /projects/<id>; Esc, Close, clicking outside
  or Back closes it. Opening that URL directly shows the same content as a
  full page (intercepting route in app/@drawer).
- Links: off-white with a faint underline that firms up on hover.
- Main projects get a one-line story; minor ones get only a name and year.
- Stars show only above 10 (RepoStars).

## Color

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#0b0b0b` | Page |
| `--panel` | `#141414` | Popup and preview surfaces |
| `--ink` | `#ededec` | Names, links |
| `--soft` | `#a1a1a0` | Body text, signature |
| `--faint` | `#6b6b6a` | Headings, years, notes |

## Type

**Mona Sans** (GitHub's open-source face, `--font-text`) for everything.
15px body, weights 400 and 500 only. Years use tabular numbers.

## Motion

- Page blocks rise in once on load (8px, 700ms, staggered 60ms).
- Every project is one line: name, a plain "what it is" summary (cut off
  with an ellipsis), stars and years. Hovering dims the others to 40% and,
  after a short delay, shows a small tooltip with the full summary and stack.
- "Other things" is folded away behind its heading (+ turns into ×).
- The drawer slides in from the right (420ms) over a dimmed page and slides
  out faster (260ms).
- KU Leuven and Study-Track links show a preview card on hover or focus.
- Everything respects `prefers-reduced-motion`.

## Signature

`public/signature.png` (from the Study-Track about page), drawn through a CSS
mask in `--soft`, 150px wide, under the intro.

## Contact

The email address and Discord handle are never in the HTML or JS as plain
text: they are stored reversed and assembled only when someone clicks
"email" or "copy my handle".
