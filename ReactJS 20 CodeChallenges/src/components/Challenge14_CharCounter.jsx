import { useState } from "react";

export default function Challenge14_CharCounter() {
  const [text, setText] = useState("");

  return (
    <div className="section">
      <input
        className="input"
        placeholder="Type something..."
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <p>Characters: {text.length}</p>
    </div>
  );
}
