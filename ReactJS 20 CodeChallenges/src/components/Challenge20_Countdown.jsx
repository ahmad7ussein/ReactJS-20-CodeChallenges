import { useEffect, useState } from "react";

export default function Challenge20_Countdown() {
  const [count, setCount] = useState(10);

  useEffect(() => {
    if (count === 0) {
      return undefined;
    }

    const id = setInterval(() => {
      setCount((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(id);
  }, [count]);

  return (
    <div className="section">
      <p>Countdown: {count}</p>
      <button className="button secondary" type="button" onClick={() => setCount(10)}>
        Restart
      </button>
    </div>
  );
}
