# Blabber — Comics News App

> Real headlines. Zero fluff. Comic strips you'll actually finish reading.

---

## Project Structure

```
blabber/
├── index.html          ← Main entry point
├── css/
│   └── styles.css      ← All styles (tokens, layout, animations)
├── js/
│   └── app.js          ← Navigation logic, comic loader
├── assets/
│   ├── entertainment.png
│   ├── war.jpg
│   ├── environment.jpg
│   ├── politics.jpg
│   ├── sports.jpg
│   └── economy.png
└── README.md
```

---

## How to Run

No build step needed. Just open `index.html` in a browser:

```bash
# Option 1 — direct open
open index.html

# Option 2 — local server (avoids any asset loading quirks)
npx serve .
# or
python3 -m http.server 3000
```

Then visit `http://localhost:3000`.

---

## Design System

### Typography
| Font | Role |
|------|------|
| `Syne 800` | Headlines, logo, UI labels |
| `DM Serif Display Italic` | Expressive accents in headlines |
| `Outfit 300–600` | Body copy, buttons, descriptions |
| `Syne Mono` | Category labels, metadata, ticker |

### Colour Tokens
| Token | Value | Use |
|-------|-------|-----|
| `--bg` | `#F5F2EC` | Warm off-white base |
| `--ink` | `#0D0D0D` | Near-black text & borders |
| `--yellow` | `#F2C94C` | Primary accent (splash, ticker, highlights) |
| `--red` | `#E8341C` | Secondary punch (logo dot, italic headings) |
| `--muted` | `#8A8070` | Warm grey for labels & descriptions |

### Topic Card Hover Colours
Each card floods with its own accent on hover:
- Entertainment → `#F2C94C` (gold)
- War → `#E8341C` (red)
- Environment → `#5CB85C` (green)
- Politics → `#4A90E2` (blue)
- Sports → `#F5A623` (orange)
- Economy → `#B8860B` (dark gold)

---

## Adding New Topics

1. Add the comic image to `assets/`
2. In `js/app.js`, add an entry to `IMGS` and `META`
3. In `index.html`, add a new `.topic-card` div inside `.topics`
4. Add a matching CSS colour class (e.g. `.tc-newcategory`) in `css/styles.css`

---

## Pages

| Page | ID | Description |
|------|----|-------------|
| Splash | `#splash` | Animated intro, auto-dismisses after ~2.6s |
| Home | `#home-page` | Landing with hero, ticker, features, CTA |
| Dashboard | `#dashboard-page` | 6-topic grid; hover floods card with colour |
| Comic | `#comic-page` | Dark-mode viewer with reactions & share |
