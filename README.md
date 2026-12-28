# Halima Zargoun — Portfolio

A bilingual (Arabic / English) portfolio site for a mobile developer, built with
plain HTML, CSS and JavaScript — no libraries, no install step, no build.

**Live:** https://halimabobaker.github.io/Halima-Portfolio/

## Files

| File | Contents |
|---|---|
| `index.html` | The whole page, with every string in both languages |
| `styles.css` | Design tokens, layout, RTL support, responsive rules |
| `script.js` | Language toggle, mobile menu, scroll reveal, counters |

## Sections

About · Projects · Skills · Experience · Education & certifications ·
Community & awards · Contact

## Running it locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Opening `index.html` straight from disk works
too; the page only falls back to not remembering the language between visits.

## Editing the content

Every translatable string carries two attributes:

```html
<h3 data-en="Mobile Team Leader" data-ar="قائدة فريق الموبايل">Mobile Team Leader</h3>
```

- `data-en` — the English text
- `data-ar` — the Arabic text
- The text between the tags is what shows before JavaScript runs; keep it the
  same as the English.

Change all three together. The toggle in the header swaps every string, flips
the text direction, switches the font and updates the document title.

## Colours

The palette comes from [coolors.co](https://coolors.co/palette/fae8eb-f6caca-e4c2c6-cd9fcc-0a014f):

`#fae8eb` · `#f6caca` · `#e4c2c6` · `#cd9fcc` · `#0a014f`

| Colour | Where it is used |
|---|---|
| `#0a014f` deep indigo | Body text, and the end of the primary button gradient |
| `#cd9fcc` orchid | The lead colour — deepened to `#7d4a7c` to hold up on white |
| `#fae8eb` pale pink | Background of the alternating sections |
| `#e4c2c6` dusty pink | Project icon and timeline markers — deepened to `#96575f` |
| `#f6caca` light pink | Dates and the availability line — deepened to `#a04d4d` |

Everything is defined as custom properties in the `:root` block at the top of
`styles.css`, so changing one value changes the whole page:

```css
--accent:    #7d4a7c;   /* lead colour */
--accent-2:  #0a014f;   /* gradient partner */
--accent-3:  #96575f;   /* icons and timeline markers */
--accent-4:  #a04d4d;   /* monospace details */
--on-accent: #ffffff;   /* text sitting on the accent gradient */
```

The original pinks are too light to read on white, which is why the site uses
deepened versions. If you change `--accent`, check two things: that it clears a
4.5 contrast ratio against white, and that `--on-accent` stays readable on top
of it — light accent takes dark text, and the other way round.

## Accessibility

- Every text and background pair meets WCAG AA.
- The layout holds from 320px up, and at larger browser font sizes.
- Motion is disabled under `prefers-reduced-motion`.
