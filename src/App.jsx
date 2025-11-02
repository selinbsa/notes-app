import { useMemo, useState } from "react";
import "./index.css";

const COLORS = ["#EA4C89", "#C084FC", "#FACC15", "#60A5FA", "#A3E635"]; // pembe, mor, sarı, mavi, yeşil

export default function App() {
  const [notes, setNotes] = useState([]); // {id,text,color,createdAt}[]
  const [query, setQuery] = useState(""); // arama metni
  const [text, setText] = useState(""); // textarea kontrolü
  const [color, setColor] = useState(COLORS[0]); // seçili renk

  // Arama filtresi
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter((n) => n.text.toLowerCase().includes(q));
  }, [notes, query]);

  // Not ekleme
  const addNote = () => {
    const t = text.trim();
    if (!t) return;
    setNotes((prev) => [
      { id: crypto.randomUUID(), text: t, color, createdAt: Date.now() },
      ...prev,
    ]);
    setText("");
  };

  // Not silme
  const removeNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="app">
      <h1>NotesApp</h1>

      {/* Search */}
      <input
        className="search"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {/* Composer */}
      <div className="composer">
        <textarea
          placeholder="Enter your note here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="row">
          <div className="swatches">
            {COLORS.map((c) => (
              <button
                key={c}
                className={`swatch ${color === c ? "active" : ""}`}
                style={{ background: c }}
                onClick={() => setColor(c)}
                aria-label={`pick ${c}`}
              />
            ))}
          </div>

          <button className="add" onClick={addNote} disabled={!text.trim()}>
            ADD
          </button>
        </div>
      </div>

      {/* List */}
      <div className="list">
        {filtered.map((n) => (
          <div key={n.id} className="note" style={{ background: n.color }}>
            <button
              className="delete"
              aria-label="delete note"
              title="Delete"
              onClick={() => removeNote(n.id)}
            >
              ×
            </button>
            {n.text}
          </div>
        ))}
      </div>
    </div>
  );
}
