import { Moon, Sun } from "lucide-react";

const ToggleTheme = ({ theme, handleToggleTheme }) => {
  return (
    <button onClick={handleToggleTheme} className="cursor-pointer">
      {theme === "dark" ? <Sun size={20}/> : <Moon size={20} />} 
    </button>
  );
};

export default ToggleTheme;
