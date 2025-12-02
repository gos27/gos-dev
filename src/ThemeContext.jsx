import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
} from "react";
import {
  createTheme,
  ThemeProvider as MUIThemeProvider,
} from "@mui/material/styles";

// 1. Create Context
const ThemeContext = createContext();
export const useThemeContext = () => useContext(ThemeContext);

// 2. Define color palettes
const lightPalette = {
  primary: { main: "#1976d2", light: "#63a4ff", dark: "#004ba0" },
  secondary: { main: "#f50057", light: "#ff5983", dark: "#bb002f" },
  success: { main: "#4caf50", light: "#80e27e", dark: "#087f23" },
  error: { main: "#d32f2f", light: "#ff6659", dark: "#9a0007" },
  warning: { main: "#ed6c02", light: "#ff9800", dark: "#b53d00" },
  info: { main: "#0288d1", light: "#03a9f4", dark: "#01579b" },
};

const darkPalette = {
  primary: { main: "#90caf9", light: "#e3f2fd", dark: "#42a5f5" },
  secondary: { main: "#f48fb1", light: "#f8bbd0", dark: "#c2185b" },
  success: { main: "#81c784", light: "#c8e6c9", dark: "#388e3c" },
  error: { main: "#e57373", light: "#ffcdd2", dark: "#d32f2f" },
  warning: { main: "#ffb74d", light: "#ffe0b2", dark: "#f57c00" },
  info: { main: "#4fc3f7", light: "#b3e5fc", dark: "#0288d1" },
};

// 3. ThemeProvider Component
export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState("light");

  // Load saved mode from localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem("themeMode");
    if (savedMode === "light" || savedMode === "dark") setMode(savedMode);
  }, []);

  // Save mode changes
  useEffect(() => {
    localStorage.setItem("themeMode", mode);
  }, [mode]);

  // Create theme dynamically
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "light" ? lightPalette : darkPalette),
        },
        typography: {
          fontFamily: "Roboto, Arial, sans-serif",
        },
      }),
    [mode]
  );

  const toggleMode = () =>
    setMode((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ mode, toggleMode }}>
      <MUIThemeProvider theme={theme}>{children}</MUIThemeProvider>
    </ThemeContext.Provider>
  );
};
