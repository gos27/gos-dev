import React from "react";
import { Container } from "@mui/material";
import { useThemeContext } from "./ThemeContext.jsx";
import NavBar from "./components/pages/NavBar.jsx";
import AboutPage from "./components/pages/AboutPage.jsx";
import Footer from "./components/pages/Footer.jsx";
import { Outlet } from "react-router-dom";
// import ErrorPage from "./components/pages/ErrorPage.jsx";

function App() {
  const { mode, toggleMode } = useThemeContext();

  return (
    <>
      <NavBar maxWidth="lg" />
      <Container
        maxWidth="lg"
        sx={{
          minHeight: "100vh",
          backgroundColor: (theme) => theme.palette.background.default,
          color: (theme) => theme.palette.text.primary,
          mt: "4rem",
          flexGrow: 1,
          p: 3,
        }}
      >
        <Outlet />
      </Container>
      <Footer maxWidth="lg" />
    </>
  );
}

export default App;
