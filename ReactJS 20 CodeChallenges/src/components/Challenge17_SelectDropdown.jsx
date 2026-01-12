import { useState } from "react";

export default function Challenge17_SelectDropdown() {
  const [level, setLevel] = useState("Beginner");

  return (
    <div className="section">
      <label className="row">
        Level
        <select
          className="input"
          value={level}
          onChange={(event) => setLevel(event.target.value)}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </label>
      <p>Selected: {level}</p>
    </div>
  );
}
