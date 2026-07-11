/** Semantic search stub — token overlap scoring until embeddings are wired. */

import { tokenize } from "./searchInternals.js";

function tokenizeDoc(text) {
  return tokenize(text);
}

export function semanticSearch(notes, query, limit = 5) {
  const qTokens = new Set(tokenize(query));
  if (!qTokens.size) {
    return [];
  }

  const scored = notes
    .map((note) => {
      const docTokens = tokenizeDoc(`${note.title} ${note.body}`);
      let overlap = 0;
      for (const t of docTokens) {
        if (qTokens.has(t)) overlap += 1;
      }
      const score = overlap / Math.sqrt(docTokens.length + 1);
      return { note, score };
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return scored.map((row) => ({
    ...row.note,
    _score: row.score,
    _engine: "semantic-stub",
  }));
}
