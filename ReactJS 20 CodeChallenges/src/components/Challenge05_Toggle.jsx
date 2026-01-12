import { useState } from "react";

export default function Challenge05_Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="section">
      <p>
        Status: <span className="badge">{isOn ? "ON" : "OFF"}</span>
      </p>
      <button
        className="button"
        type="button"
        onClick={() => setIsOn((prev) => !prev)}
      >
        Toggle
      </button>
    </div>
  );
}
