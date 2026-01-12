import { useState } from "react";

export default function Challenge03_Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="section">
      <p>Count: {count}</p>
      <button
        className="button"
        type="button"
        onClick={() => setCount((prev) => prev + 1)}
      >
        +1
      </button>
    </div>
  );
}
