import { useState } from "react";
import { products } from "../data/sampleData";

export default function Challenge09_SearchFilter() {
  const [query, setQuery] = useState("");

  const filtered = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="section">
      <input
        className="input"
        placeholder="Search products..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <ul className="list">
        {filtered.map((product) => (
          <li key={product.id} className="card">
            {product.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
