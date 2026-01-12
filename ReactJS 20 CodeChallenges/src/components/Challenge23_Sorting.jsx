import { useMemo, useState } from "react";
import { sortableItems } from "../data/sampleData";

export default function Challenge23_Sorting() {
  const [sortField, setSortField] = useState("name");
  const [direction, setDirection] = useState("asc");

  const sortedItems = useMemo(() => {
    const items = [...sortableItems];
    items.sort((a, b) => {
      if (sortField === "name") {
        const result = a.name.localeCompare(b.name);
        return direction === "asc" ? result : -result;
      }
      const result = a.price - b.price;
      return direction === "asc" ? result : -result;
    });
    return items;
  }, [direction, sortField]);

  return (
    <div className="section">
      <div className="row">
        <label>
          Sort by
          <select
            className="input"
            value={sortField}
            onChange={(event) => setSortField(event.target.value)}
          >
            <option value="name">Name</option>
            <option value="price">Price</option>
          </select>
        </label>
        <button
          className="button secondary"
          type="button"
          onClick={() =>
            setDirection((prev) => (prev === "asc" ? "desc" : "asc"))
          }
        >
          Direction: {direction}
        </button>
      </div>
      <ul className="list">
        {sortedItems.map((item) => (
          <li key={item.id} className="card">
            {item.name} - ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
