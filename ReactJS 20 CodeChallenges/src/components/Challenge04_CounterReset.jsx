import { useState } from "react";

export default function Challenge04_CounterReset() {
  const [count, setCount] = useState(0);

  return (
    <div className="section">
      <p>Count: {count}</p>
      <div className="row">
        <button
          className="button"
          type="button"
          onClick={() => setCount((prev) => prev + 1)}
        >
          +1
        </button>
        <button
          className="button secondary"
          type="button"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
