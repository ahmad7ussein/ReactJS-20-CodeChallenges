import { useState } from "react";

export default function Challenge06_ShowHide() {
  const [show, setShow] = useState(true);

  return (
    <div className="section">
      <button
        className="button"
        type="button"
        onClick={() => setShow((prev) => !prev)}
      >
        {show ? "Hide" : "Show"} Paragraph
      </button>
      {show && <p>This paragraph can be hidden or shown.</p>}
    </div>
  );
}
