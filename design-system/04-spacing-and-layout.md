# Spacing and layout

Every distance comes from an 11-step scale built on 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 and 192.

| Where | Distance |
|---|---|
| Icon to label | `s-1` to `s-2` |
| Heading to its paragraph | `s-5`, or `s-6` under H2 |
| Card padding | `s-5` to `s-6` |
| Between blocks in a section | `s-7` |
| Two-column gap | `s-8` |
| Above and below a section | 96 px on mobile and tablet, growing to 192 px on very wide screens |
| Above and below a tighter section | 64 to 96 px |

## Layout rules

1. One idea per section, with its heading at the top left. Gallery and the closing band are centred.
2. Put text and photograph side by side on desktop, and text first on mobile.
3. Separate sections with space. Use a hairline only inside a section.
4. Pills for things you press, 20 px corners for things that hold content, square corners for anything that touches the screen edge.
5. Shadows show that something floats: `sh-sm` at rest, `sh-md` on hover, `sh-float` for dialogs. They are tinted with `ink`, never pure black.
