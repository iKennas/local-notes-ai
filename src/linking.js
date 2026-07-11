/** AI linking stub — suggests related notes by shared tags and title tokens. */

import { tokenize } from "./searchInternals.js";

export function suggestLinks(note, allNotes, limit = 3) {
  const selfTokens = new Set([
    ...tokenize(note.title),
    ...(note.tags || []).map((t) => t.toLowerCase()),
  ]);

  return allNotes
    .filter((n) => n.id !== note.id)
    .map((other) => {
      const otherTokens = new Set([
        ...tokenize(other.title),
        ...(other.tags || []).map((t) => t.toLowerCase()),
      ]);
      let shared = 0;
      for (const t of selfTokens) {
        if (otherTokens.has(t)) shared += 1;
      }
      return { note: other, score: shared };
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((row) => ({
      id: row.note.id,
      title: row.note.title,
      reason: `shared keywords (${row.score})`,
      _engine: "link-stub",
    }));
}
