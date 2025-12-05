import { createContext, useContext, useState } from 'react';

export const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(false);

    const toggleTheme = () => {
        setTheme((prev) => !prev);
        document.body.classList.toggle('dark');
    };

    return (
      <ThemeContext.Provider value={{theme, toggleTheme}}>
        {children}
      </ThemeContext.Provider>
    )
};

export const useTheme = () => useContext(ThemeContext)
