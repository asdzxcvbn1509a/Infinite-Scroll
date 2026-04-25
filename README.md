# Unsplash Infinite Scroll Gallery

A responsive, dark-themed photo gallery that streams beautiful imagery from the [Unsplash API](https://unsplash.com/developers) and loads more as you scroll.

Built with vanilla **HTML, CSS, and JavaScript** — no frameworks, no build step.

## Features

- **Infinite scroll** — new photos load automatically as you near the bottom of the page
- **Responsive grid layout** — adapts from multi-column desktop to single-column mobile using CSS Grid `auto-fill`
- **Modern dark UI** — gradient accents, rounded cards, smooth hover zoom + overlay
- **Fade-in animation** — staggered rise-in effect as photos load
- **Loading spinner** — visible until every image in a batch finishes loading
- **Accessibility** — keyboard focus rings, `aria-busy` loader, `prefers-reduced-motion` support
- **Performance** — native lazy-loading, async decoding, request guard to prevent duplicate fetches

## Project structure

```
.
├── index.html    # Markup, header, grid container, loader, footer
├── style.css     # Theme, grid, animations, responsive breakpoints
└── script.js     # Fetch logic, infinite scroll, render loop
```

## Getting started

### 1. Clone or download

```bash
git clone <this-repo>
cd "Unsplash API"
```

### 2. Add your Unsplash API key

Register a free developer account at [unsplash.com/developers](https://unsplash.com/developers), create an application, and copy the **Access Key**.

Open [script.js](script.js) and replace the `apiKey` value:

```js
const apiKey = "YOUR_UNSPLASH_ACCESS_KEY";
```

### 3. Run it

The project is fully static — just open [index.html](index.html) in your browser.

For best results (and to avoid any future CORS quirks), serve it through a local static server:

```bash
# Any of these work
npx serve .
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Configuration

A few knobs at the top of [script.js](script.js):

| Variable | Purpose | Default |
| --- | --- | --- |
| `count` | Photos fetched per batch | `10` |
| Scroll threshold | Pixels from page bottom that trigger the next fetch | `600` |

CSS theming is centralized in `:root` custom properties in [style.css](style.css) — change `--accent`, `--bg`, `--radius`, etc. to restyle the whole app.

## Responsive breakpoints

| Width | Layout |
| --- | --- |
| ≥ 900px | Auto-fill columns, min 260px |
| ≤ 900px | Auto-fill columns, min 200px |
| ≤ 600px | 2 columns |
| ≤ 380px | 1 column |

## Notes on the API

- The free Unsplash tier allows **50 requests/hour** in demo mode. The `/photos/random` endpoint is used with `count` to pull a batch per request.
- The `apiKey` lives client-side, which is fine for personal/demo use — for production, proxy requests through your own backend so the key isn't exposed.

## License

Photos are provided by [Unsplash](https://unsplash.com) under the [Unsplash License](https://unsplash.com/license). Code in this repo is free to use and modify.
