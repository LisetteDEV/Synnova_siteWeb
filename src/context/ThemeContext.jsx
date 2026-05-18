import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Read saved preference; default to dark if nothing saved
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('synnova-theme');
    return saved !== 'light'; // dark unless explicitly saved as 'light'
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
      root.style.background = '#1A1A1A';
      localStorage.setItem('synnova-theme', 'dark');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
      root.style.background = '#ffffff';
      localStorage.setItem('synnova-theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
