# Alex's Book Finder


A fast, modern React (Vite + TypeScript + Tailwind) app for exploring the Open Library catalog. Built for the **Book Finder** user persona (Alex, a college student).


## ✨ Features
- **Powerful search** by title, author, and subject (uses `https://openlibrary.org/search.json?...`).
- **Filters**: language, full text availability; **Sorting**: relevance, year, editions.
- **Infinite scroll** with result count and loading state.
- **Book detail drawer** with cover, subjects, links to Open Library work and editions.
- **Favorites** using localStorage (via Zustand store).
- **Responsive, dark UI** using Tailwind.
- **PWA-ish**: caches API responses and cover images for better offline behavior with a small service worker.
- **TypeScript** types for Open Library responses.
- **Basic tests** with Vitest.


## 🚀 Getting Started