# 🔴 Pokémon Explorer — API Integration Project

A fully responsive Pokémon browser built with **vanilla JavaScript** and the **Fetch API**, featuring search, type filtering, loading/error states, and a detail modal.

---

## 🚀 Live Demo
> Deploy via GitHub Pages and paste your link here.

---

## 📡 API Used — PokéAPI

**Base URL:** `https://pokeapi.co/api/v2`

| Endpoint | Purpose |
|---|---|
| `GET /pokemon?limit=150` | Fetch list of first 150 Pokémon |
| `GET /pokemon/{id}` | Fetch full details (stats, types, sprites, abilities) |

**Why PokéAPI?**
- Completely free, no API key required
- Rich data: sprites, base stats, types, abilities, height, weight
- Reliable, well-documented, CORS-enabled
- Perfect for demonstrating parallel `Promise.all` fetching

---

## ✨ Features

| Feature | Details |
|---|---|
| Fetch API | Parallel fetch of 150 Pokémon using `Promise.all` |
| Loading State | Spinner shown while data is being fetched |
| Error State | Error message + Retry button on network failure |
| Search | Filter by name or Pokédex number in real-time |
| Type Filter | Dropdown to filter by any Pokémon type (18 types) |
| Empty State | Friendly message when no results match |
| Detail Modal | Click any card → stats, abilities, height, weight |
| Type Colors | Each type has its own color badge & card tint |
| Responsive | Works on mobile, tablet, and desktop |

---

## 🗂️ File Structure

```
Api Integration Project/
├── index.html   # App markup & modal structure
├── style.css    # Grid, cards, type colors, modal, animations
├── app.js       # Fetch logic, state, search/filter, DOM rendering
└── README.md    # Documentation
```

---

## 🧠 JS / Web Concepts Used

- `fetch()` with `async/await`
- `Promise.all()` for parallel API calls
- Error handling with `try/catch`
- DOM creation with `createElement` & `innerHTML`
- Event delegation & keyboard events (`Escape` to close modal)
- CSS animation delays for staggered card entrance
- `loading="lazy"` on images for performance

---

## 🛠️ Run Locally

```bash
# No build step — just open in browser
open index.html
```

> Note: Requires internet connection to reach PokéAPI.

---

## 📦 Deploy to GitHub Pages

1. Push folder to a GitHub repo
2. Settings → Pages → Source: `main` / root
3. Live at: `https://<username>.github.io/<repo-name>`
