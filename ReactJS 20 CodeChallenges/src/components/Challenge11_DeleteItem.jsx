import { useState } from "react";
import { items as initialItems } from "../data/sampleData";

export default function Challenge11_DeleteItem() {
  const [items, setItems] = useState(initialItems);

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item.id} className="card row">
          <span>{item.name}</span>
          <button
            className="button danger"
            type="button"
            onClick={() => handleDelete(item.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
