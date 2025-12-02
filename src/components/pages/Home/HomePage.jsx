import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import Hero from "./Hero";
import Display from "./Display";
import Features from "./Features";

const HomePage = () => {
  const pageTitle = "Home";
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    document.title = pageTitle || "GOS-DEV";
  }, [pageTitle]);

  return (
    <Container
      maxWidth="md"
      sx={{ backgroundColor: "primary.light", my: 4, p: 4, borderRadius: 3 }}
    >
      <Typography
        variant="h3"
        color="#fff"
        backgroundColor="primary.main"
        borderRadius={3}
        mb={2}
        pt={3}
        height={60}
        sx={{ textAlign: "center", textTransform: "uppercase" }}
      >
        Home
      </Typography>
      <Hero />
      <Features />
      <Display />
    </Container>
  );
};

export default HomePage;
