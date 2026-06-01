# 📝 To-Do List App — JS Mini Project

A lightweight, interactive To-Do List app built with **vanilla JavaScript** and DOM manipulation. No frameworks, no dependencies.

---

## 🚀 Live Demo
> Deploy via GitHub Pages and paste your link here.

---

## ✨ Features

| Feature | Description |
|---|---|
| Add Tasks | Type + press Enter or click Add |
| Complete Tasks | Click the circle checkbox to toggle done |
| Delete Tasks | Click ✕ to remove a task |
| Filter | View All / Active / Completed tasks |
| Clear Completed | Remove all done tasks at once |
| Persistent Storage | Tasks saved in `localStorage` — survive page refresh |
| XSS Safe | User input is HTML-escaped before rendering |

---

## 🗂️ File Structure

```
Java Mini Project/
├── index.html   # App structure & markup
├── style.css    # Styling & animations
├── app.js       # All DOM logic & state management
└── README.md    # Documentation
```

---

## 🧠 DOM Concepts Used

- `document.getElementById` / `querySelector` / `querySelectorAll`
- `createElement`, `innerHTML`, `appendChild`
- Event listeners — `click`, `keydown`
- Event delegation on the task list
- `classList.add/remove/toggle`
- `localStorage.getItem/setItem`
- `dataset` attributes for task IDs

---

## 🛠️ How to Run Locally

```bash
# Just open in browser — no build step needed
open index.html
```

---

## 📦 Deploy to GitHub Pages

1. Push this folder to a GitHub repository
2. Go to **Settings → Pages**
3. Set source: `main` branch, `/ (root)`
4. Live at: `https://<username>.github.io/<repo-name>`

---

## 📸 Screenshots

> Add screenshots of the app here after running it.

---

## 🔧 Tech Stack

- HTML5
- CSS3 (Flexbox, CSS animations)
- Vanilla JavaScript (ES6+)
