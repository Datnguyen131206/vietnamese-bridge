# Accessibility

The target is WCAG 2.2 level AA. Results below were measured on the site on 21 December 2026.

## Contrast

Body text, secondary text, links, buttons and footer all pass. Ratios for every pair are on the ContrastResults card. These five fail:

| Where | Ratio | Needs | Fix |
|---|---|---|---|
| Focus ring on the page | 2.06:1 | 3:1 | Use `action` for the ring on light grounds (4.69:1). Keep `focus-ring` on dark. |
| Focus ring on the white form | 2.49:1 | 3:1 | Same fix (5.67:1) |
| Line under each form field | 1.48:1 | 3:1 | Use `border-strong` (4.29:1) |
| Motto bar, light end | 3.59:1 | 4.5:1 | End the gradient at `sky-600` (5.67:1) |
| `warning` text on `warning-bg` | 4.23:1 | 4.5:1 | Set the words in `ink`. Not used on the site today. |

White text on photographs relies on the scrim. The hero scrim gives at least 5.2:1 wherever it is 62% or darker.

## Touch targets

AA asks for 24 px, or enough space around a smaller target. This system aims for 44 px for stand-alone controls.

| Control | Size | AA | 44 px goal |
|---|---|---|---|
| Buttons, desktop / mobile | 56 / 46 px | Pass | Met |
| Header Contact now, Menu, desktop | 44 px | Pass | Met |
| Action bar on mobile | 60 px | Pass | Met |
| Footer page links on mobile | 44 px | Pass | Met |
| Menu and language on mobile | 40 px | Pass | Missed by 4 px |
| Form fields | 40 px | Pass | Missed by 4 px |
| Calendar days | 36 px | Pass | Missed by 8 px |
| Language pills on desktop | 29 px | Pass | Mouse only |
| Phone and email in the footer | 19 px, 32 px apart | Pass by spacing | Give them 44 px rows on mobile |

## Focus and keyboard

- Every control shows a 3 px ring, 2 px away from its edge. Never remove it.
- Everything works by keyboard. Arrow keys move the gallery; Escape closes the menu and date picker.
- Focus moves into a dialog when it opens and back to its button when it closes.
- The current page is marked with `aria-current="page"` as well as a rule.

## Forms

Labels stay visible above each field. An error has a red line, an icon and a sentence, is linked with `aria-describedby`, and is listed at the top after Send. The success message uses `role="status"`, so screen readers announce it.

## Alt text

| Image | Write | Example |
|---|---|---|
| Photograph that carries meaning | What is happening, in one sentence | "A long table of guests sharing a meal in the farmhouse at dusk." |
| Photograph behind text | `alt=""` | Home hero, pillar cards |
| Icon beside a word | `aria-hidden="true"` | Envelope beside "Email" |
| Icon alone in a button | `aria-label` with the action | "Next photograph" |
| Video | `aria-label`, or hide it when it only decorates | "Drone flight over the property" |

Do not begin with "photo of", and do not name people without asking them. Translate alt text along with the page.

## Movement and language

Reduced motion turns off sliding and fading. Mark each language name with its own `lang`, and update the page's `lang` when the language changes.
