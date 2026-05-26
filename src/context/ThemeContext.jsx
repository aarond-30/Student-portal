import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {

  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (

    <ThemeContext.Provider
      value={{
        darkMode,
        toggleTheme,
      }}
    >

      <div
        className={
          darkMode
            ? "bg-[#0f172a] text-white min-h-screen"
            : "bg-gray-100 text-black min-h-screen"
        }
      >
        {children}
      </div>

    </ThemeContext.Provider>

  );
}

export function useTheme() {
  return useContext(ThemeContext);
}