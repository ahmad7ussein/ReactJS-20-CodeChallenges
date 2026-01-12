import useLocalStorage from "../hooks/useLocalStorage";

export default function Challenge25_useLocalStorageDemo() {
  const [theme, setTheme] = useLocalStorage("challenge-theme", "light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="section">
      <div
        className={`theme-box ${theme === "dark" ? "theme-dark" : "theme-light"}`}
      >
        <p>Theme stored in localStorage: {theme}</p>
        <button className="button" type="button" onClick={toggleTheme}>
          Toggle Theme
        </button>
      </div>
    </div>
  );
}
