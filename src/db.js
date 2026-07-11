import Dexie from "dexie";

export class NotesDB extends Dexie {
  notes;

  constructor() {
    super("local-notes-ai");
    this.version(1).stores({
      notes: "++id, title, updatedAt, *tags",
    });
    this.notes = this.table("notes");
  }
}

export const db = new NotesDB();

export async function listNotes() {
  return db.notes.orderBy("updatedAt").reverse().toArray();
}

export async function getNote(id) {
  return db.notes.get(id);
}

export async function saveNote({ id, title, body, tags = [] }) {
  const now = Date.now();
  if (id) {
    await db.notes.update(id, { title, body, tags, updatedAt: now });
    return id;
  }
  return db.notes.add({ title, body, tags, createdAt: now, updatedAt: now });
}

export async function deleteNote(id) {
  await db.notes.delete(id);
}
