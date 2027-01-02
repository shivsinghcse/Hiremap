import { useEffect, useState } from "react";
import ThemeContext from "./ThemeContext";


function getUsersDefaultTheme() {
  const savedThemeValue = localStorage.getItem("theme");
  let savedTheme;
  if (savedThemeValue === "dark") {
    savedTheme = "dark";
  } else if (savedThemeValue === "light") {
    savedTheme = "light";
  } else {
    savedTheme = null;
  }

  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

  return savedTheme || systemTheme;
}

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getUsersDefaultTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, handleToggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
