import React from "react";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#2563eb",
      light: "#06b6d4",
      dark: "#2563eb",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#06b6d4",
      contrastText: "#ffffff",
    },
    background: {
      default: "#edf2f8",
      paper: "#f4f7fb",
    },
    text: {
      primary: "#17233b",
      secondary: "#58667c",
    },
  },
  typography: {
    fontFamily: "Verdana, Geneva, Tahoma, sans-serif",
  },
});

const AppThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    {children}
  </ThemeProvider>
);

export default AppThemeProvider;
