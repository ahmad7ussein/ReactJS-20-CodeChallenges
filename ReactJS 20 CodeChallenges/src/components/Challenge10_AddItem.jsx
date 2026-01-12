import { useState } from "react";

export default function Challenge10_AddItem() {
  const [items, setItems] = useState([
    { id: 1, name: "Milk" },
    { id: 2, name: "Bread" },
    { id: 3, name: "Coffee" },
  ]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      return;
    }
    setItems((prev) => [...prev, { id: Date.now(), name: trimmed }]);
    setInput("");
  };

  return (
    <div className="section">
      <div className="row">
        <input
          className="input"
          placeholder="Add item..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <button className="button" type="button" onClick={handleAdd}>
          Add
        </button>
      </div>
      <ul className="list">
        {items.map((item) => (
          <li key={item.id} className="card">
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
