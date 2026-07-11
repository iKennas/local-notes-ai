# local-notes-ai

Offline-first markdown notes in the browser. Notes live in **IndexedDB** (Dexie), render as Markdown, with stubbed **semantic search** and **AI linking** you can swap for embeddings later.

Built to keep a personal wiki working on a plane with no backend.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173. Data stays in your browser — clear site data to reset.

## Features

| Feature | Status |
|---------|--------|
| Markdown editor + preview | Works offline |
| IndexedDB persistence | Dexie |
| Semantic search | Token-overlap stub (`src/search.js`) |
| Related notes | Tag/title stub (`src/linking.js`) |

## Layout

```
src/
  db.js              Dexie schema + CRUD
  search.js          semantic search stub
  linking.js         AI link suggestions stub
  App.jsx            sidebar + editor UI
```

## Tests

```bash
npm test
```

Uses `fake-indexeddb` so Vitest can exercise Dexie without a browser.

## License

MIT — see [LICENSE](LICENSE).
