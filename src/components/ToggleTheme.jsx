import { Moon, Sun } from "lucide-react";
import useTheme from "../hooks/useTheme";

const ToggleTheme = () => {
  const { theme, handleToggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={handleToggleTheme}
      aria-label={
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      }
      className="cursor-pointer text-text"
    >
      {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};

export default ToggleTheme;
