import { useState } from "react";
import { editableItems } from "../data/sampleData";

export default function Challenge12_InlineEdit() {
  const [items, setItems] = useState(editableItems);
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState("");

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditingValue(item.name);
  };

  const saveEdit = (id) => {
    const trimmed = editingValue.trim();
    if (!trimmed) {
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, name: trimmed } : item
      )
    );
    setEditingId(null);
    setEditingValue("");
  };

  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item.id} className="card row">
          {editingId === item.id ? (
            <input
              className="input"
              value={editingValue}
              onChange={(event) => setEditingValue(event.target.value)}
            />
          ) : (
            <span>{item.name}</span>
          )}
          {editingId === item.id ? (
            <button
              className="button"
              type="button"
              onClick={() => saveEdit(item.id)}
            >
              Save
            </button>
          ) : (
            <button
              className="button secondary"
              type="button"
              onClick={() => startEdit(item)}
            >
              Edit
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
