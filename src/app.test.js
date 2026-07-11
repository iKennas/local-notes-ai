import { describe, it, expect, beforeEach } from "vitest";
import Dexie from "dexie";
import { semanticSearch } from "./search";
import { suggestLinks } from "./linking";
import { saveNote, listNotes } from "./db";

describe("semantic search stub", () => {
  it("ranks notes by token overlap", () => {
    const notes = [
      { id: 1, title: "Redis caching", body: "TTL and eviction policies" },
      { id: 2, title: "Cooking pasta", body: "boil water add salt" },
    ];
    const hits = semanticSearch(notes, "redis ttl");
    expect(hits[0].id).toBe(1);
    expect(hits[0]._engine).toBe("semantic-stub");
  });
});

describe("linking stub", () => {
  it("suggests notes with shared tags", () => {
    const notes = [
      { id: 1, title: "GraphQL intro", tags: ["api", "graphql"] },
      { id: 2, title: "REST vs GraphQL", tags: ["api"] },
      { id: 3, title: "Gardening", tags: ["hobby"] },
    ];
    const links = suggestLinks(notes[0], notes);
    expect(links.some((l) => l.id === 2)).toBe(true);
    expect(links.every((l) => l._engine === "link-stub")).toBe(true);
  });
});

describe("IndexedDB notes", () => {
  beforeEach(async () => {
    await Dexie.delete("local-notes-ai");
  });

  it("persists and lists notes", async () => {
    await saveNote({ title: "First", body: "Hello **world**", tags: ["demo"] });
    const all = await listNotes();
    expect(all.length).toBe(1);
    expect(all[0].title).toBe("First");
  });
});
