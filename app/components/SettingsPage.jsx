import { useState, useEffect } from "react";

export default function Settings() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Paramètres</h1>
      <div className="flex items-center gap-4">
        <span>Thème sombre</span>
        <button
          onClick={toggleTheme}
          className="w-12 h-6 flex items-center bg-gray-300 rounded-full p-1 relative"
        >
          <span
            className={`bg-white w-4 h-4 rounded-full shadow transform transition-transform ${
              theme === "dark" ? "translate-x-6" : ""
            }`}
          ></span>
        </button>
      </div>
    </div>
  );
}
