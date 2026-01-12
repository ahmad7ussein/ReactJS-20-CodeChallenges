import { useState } from "react";
import { items } from "../data/sampleData";

export default function Challenge08_FilterList() {
  const [showAvailable, setShowAvailable] = useState(false);

  const filtered = showAvailable ? items.filter((item) => item.available) : items;

  return (
    <div className="section">
      <button
        className="button"
        type="button"
        onClick={() => setShowAvailable((prev) => !prev)}
      >
        {showAvailable ? "Show All" : "Show Available"}
      </button>
      <ul className="list">
        {filtered.map((item) => (
          <li key={item.id} className="card">
            {item.name} {item.available ? "(Available)" : "(Unavailable)"}
          </li>
        ))}
      </ul>
    </div>
  );
}
