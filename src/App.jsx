import { useCallback, useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { deleteNote, listNotes, saveNote } from "./db";
import { semanticSearch } from "./search";
import { suggestLinks } from "./linking";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const [query, setQuery] = useState("");
  const [searchHits, setSearchHits] = useState([]);
  const [links, setLinks] = useState([]);

  const refresh = useCallback(async () => {
    const all = await listNotes();
    setNotes(all);
    return all;
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    const current = notes.find((n) => n.id === activeId);
    if (current) {
      setLinks(suggestLinks(current, notes));
    } else {
      setLinks([]);
    }
  }, [activeId, notes]);

  function selectNote(note) {
    setActiveId(note.id);
    setTitle(note.title);
    setBody(note.body);
    setTags((note.tags || []).join(", "));
  }

  async function onSave() {
    const id = await saveNote({
      id: activeId,
      title,
      body,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });
    const all = await refresh();
    setActiveId(id);
    if (query) {
      setSearchHits(semanticSearch(all, query));
    }
  }

  async function onNew() {
    setActiveId(null);
    setTitle("");
    setBody("");
    setTags("");
  }

  async function onDelete() {
    if (!activeId) return;
    await deleteNote(activeId);
    await onNew();
    await refresh();
  }

  function onSearch(e) {
    e.preventDefault();
    setSearchHits(semanticSearch(notes, query));
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h1>Local Notes</h1>
        <p className="meta">Offline-first · IndexedDB</p>
        <button type="button" onClick={onNew}>
          New note
        </button>
        <form onSubmit={onSearch}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Semantic search (stub)"
          />
        </form>
        {searchHits.length > 0 && (
          <div className="search-results">
            <strong>Search</strong>
            <ul>
              {searchHits.map((n) => (
                <li key={n.id}>
                  <button type="button" className="note-item" onClick={() => selectNote(n)}>
                    {n.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <ul>
          {notes.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                className={`note-item ${n.id === activeId ? "active" : ""}`}
                onClick={() => selectNote(n)}
              >
                {n.title || "Untitled"}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <main className="main">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />
        <input
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="Tags (comma separated)"
        />
        <textarea
          className="editor"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Markdown body"
        />
        <div>
          <button type="button" onClick={onSave}>
            Save
          </button>{" "}
          <button type="button" onClick={onDelete} disabled={!activeId}>
            Delete
          </button>
        </div>

        {links.length > 0 && (
          <div className="links">
            <strong>AI links (stub)</strong>
            <ul>
              {links.map((l) => (
                <li key={l.id}>
                  {l.title} — <span className="meta">{l.reason}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <section className="preview">
          <h2>Preview</h2>
          <ReactMarkdown>{body || "*Nothing yet*"}</ReactMarkdown>
        </section>
      </main>
    </div>
  );
}
