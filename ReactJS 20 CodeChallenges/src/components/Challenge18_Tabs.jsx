import { useState } from "react";

const tabs = {
  Overview: "Welcome to the course overview.",
  Lessons: "Lessons are organized by topics and exercises.",
  Reviews: "Student reviews will appear here.",
};

export default function Challenge18_Tabs() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="section">
      <div className="tab-buttons">
        {Object.keys(tabs).map((tab) => (
          <button
            key={tab}
            className={tab === activeTab ? "tab-button active" : "tab-button"}
            type="button"
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="card">{tabs[activeTab]}</div>
    </div>
  );
}
