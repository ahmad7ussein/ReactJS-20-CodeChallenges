import { useState } from "react";
import Challenge01_Hello from "./components/Challenge01_Hello";
import Challenge02_UserCard from "./components/Challenge02_UserCard";
import Challenge03_Counter from "./components/Challenge03_Counter";
import Challenge04_CounterReset from "./components/Challenge04_CounterReset";
import Challenge05_Toggle from "./components/Challenge05_Toggle";
import Challenge06_ShowHide from "./components/Challenge06_ShowHide";
import Challenge07_ListMap from "./components/Challenge07_ListMap";
import Challenge08_FilterList from "./components/Challenge08_FilterList";
import Challenge09_SearchFilter from "./components/Challenge09_SearchFilter";
import Challenge10_AddItem from "./components/Challenge10_AddItem";
import Challenge11_DeleteItem from "./components/Challenge11_DeleteItem";
import Challenge12_InlineEdit from "./components/Challenge12_InlineEdit";
import Challenge13_TodoCheckbox from "./components/Challenge13_TodoCheckbox";
import Challenge14_CharCounter from "./components/Challenge14_CharCounter";
import Challenge15_FormSubmit from "./components/Challenge15_FormSubmit";
import Challenge16_Validations from "./components/Challenge16_Validations";
import Challenge17_SelectDropdown from "./components/Challenge17_SelectDropdown";
import Challenge18_Tabs from "./components/Challenge18_Tabs";
import Challenge19_Modal from "./components/Challenge19_Modal";
import Challenge20_Countdown from "./components/Challenge20_Countdown";
import Challenge21_Fetch from "./components/Challenge21_Fetch";
import Challenge22_Pagination from "./components/Challenge22_Pagination";
import Challenge23_Sorting from "./components/Challenge23_Sorting";
import Challenge24_useMemo from "./components/Challenge24_useMemo";
import Challenge25_useLocalStorageDemo from "./components/Challenge25_useLocalStorageDemo";

const challenges = [
  {
    id: 1,
    title: "Hello Component",
    instructions: "Render <h1>React Hello</h1> using JSX only.",
    render: () => <Challenge01_Hello />,
  },
  {
    id: 2,
    title: "UserCard",
    instructions: "Accept name and title props and display them.",
    render: () => <Challenge02_UserCard name="Sara Ahmed" title="Frontend Developer" />,
  },
  {
    id: 3,
    title: "Counter",
    instructions: "Start at 0 and increment by 1 using setCount(prev => prev + 1).",
    render: () => <Challenge03_Counter />,
  },
  {
    id: 4,
    title: "Counter with Reset",
    instructions: "Add a Reset button that sets count back to 0 without reload.",
    render: () => <Challenge04_CounterReset />,
  },
  {
    id: 5,
    title: "Toggle ON/OFF",
    instructions: "Toggle boolean state and display ON or OFF.",
    render: () => <Challenge05_Toggle />,
  },
  {
    id: 6,
    title: "Hide/Show Paragraph",
    instructions: "Toggle paragraph visibility using conditional rendering.",
    render: () => <Challenge06_ShowHide />,
  },
  {
    id: 7,
    title: "List Render with map",
    instructions: "Render products list from an array using map and key.",
    render: () => <Challenge07_ListMap />,
  },
  {
    id: 8,
    title: "Filter List",
    instructions: "Button \"Show Available\" filters items by available = true.",
    render: () => <Challenge08_FilterList />,
  },
  {
    id: 9,
    title: "Search Filter",
    instructions: "Input filters list by name in real-time using toLowerCase + includes.",
    render: () => <Challenge09_SearchFilter />,
  },
  {
    id: 10,
    title: "Add Item",
    instructions: "Input + Add button adds item; prevent empty using trim().",
    render: () => <Challenge10_AddItem />,
  },
  {
    id: 11,
    title: "Delete Item",
    instructions: "Each item has Delete button; update immutably using filter by id.",
    render: () => <Challenge11_DeleteItem />,
  },
  {
    id: 12,
    title: "Inline Edit",
    instructions: "Edit turns item into input, Save commits; only one item editable at a time.",
    render: () => <Challenge12_InlineEdit />,
  },
  {
    id: 13,
    title: "Todo with Checkbox",
    instructions: "Checkbox toggles done; show line-through when checked.",
    render: () => <Challenge13_TodoCheckbox />,
  },
  {
    id: 14,
    title: "Character Counter",
    instructions: "Show typed length; if empty show 0.",
    render: () => <Challenge14_CharCounter />,
  },
  {
    id: 15,
    title: "Simple Form Submit",
    instructions: "Form (name, email) prints data in UI; use preventDefault.",
    render: () => <Challenge15_FormSubmit />,
  },
  {
    id: 16,
    title: "Basic Validations",
    instructions: "Email contains @ and name length >= 3; show per-field errors.",
    render: () => <Challenge16_Validations />,
  },
  {
    id: 17,
    title: "Select Dropdown",
    instructions: "Controlled Level select; display selection.",
    render: () => <Challenge17_SelectDropdown />,
  },
  {
    id: 18,
    title: "Tabs Component",
    instructions: "3 tabs (Overview/Lessons/Reviews); only one active.",
    render: () => <Challenge18_Tabs />,
  },
  {
    id: 19,
    title: "Modal",
    instructions: "Open/Close modal; clicking overlay closes (target vs currentTarget).",
    render: () => <Challenge19_Modal />,
  },
  {
    id: 20,
    title: "Countdown Timer",
    instructions: "Countdown from 10 to 0 using useEffect + setInterval + cleanup.",
    render: () => <Challenge20_Countdown />,
  },
  {
    id: 21,
    title: "Fetch API",
    instructions: "Fetch 10 posts; show Loader while loading and Error on failure.",
    render: () => <Challenge21_Fetch />,
  },
  {
    id: 22,
    title: "Pagination",
    instructions: "Show 5 items per page with Prev/Next; disable at bounds.",
    render: () => <Challenge22_Pagination />,
  },
  {
    id: 23,
    title: "Sorting",
    instructions: "Toggle sort asc/desc by name or price; do not mutate original array.",
    render: () => <Challenge23_Sorting />,
  },
  {
    id: 24,
    title: "useMemo Performance",
    instructions: "Search large list using useMemo for filtered results.",
    render: () => <Challenge24_useMemo />,
  },
  {
    id: 25,
    title: "useLocalStorage Hook",
    instructions: "Custom hook saves/reads value using JSON stringify/parse.",
    render: () => <Challenge25_useLocalStorageDemo />,
  },
];

export default function App() {
  const [activeId, setActiveId] = useState(1);
  const activeChallenge = challenges.find((challenge) => challenge.id === activeId);

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="sidebar-title">Challenges</h2>
        <ul className="challenge-list">
          {challenges.map((challenge) => (
            <li key={challenge.id}>
              <button
                className={
                  challenge.id === activeId
                    ? "challenge-button active"
                    : "challenge-button"
                }
                onClick={() => setActiveId(challenge.id)}
                type="button"
              >
                {String(challenge.id).padStart(2, "0")} - {challenge.title}
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <main className="main">
        <div className="challenge-header">
          <h1 className="challenge-title">
            {String(activeChallenge.id).padStart(2, "0")} - {activeChallenge.title}
          </h1>
          <p className="challenge-instructions">{activeChallenge.instructions}</p>
        </div>
        <div className="challenge-preview">{activeChallenge.render()}</div>
      </main>
    </div>
  );
}
