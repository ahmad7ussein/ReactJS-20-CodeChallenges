import { useMemo, useState } from "react";
import { largeList } from "../data/sampleData";

export default function Challenge24_useMemo() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const lower = query.toLowerCase();
    return largeList.filter((item) => item.name.toLowerCase().includes(lower));
  }, [largeList, query]);

  return (
    <div className="section">
      <input
        className="input"
        placeholder="Search large list..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p>Results: {filtered.length}</p>
      <ul className="list">
        {filtered.slice(0, 20).map((item) => (
          <li key={item.id} className="card">
            {item.name}
          </li>
        ))}
      </ul>
      <p>Showing first 20 matches.</p>
    </div>
  );
}
