import React, { useState, useEffect } from "react";
import { Box, Container, Paper, Tab, Tabs, Typography } from "@mui/material";
import SignUp from "./SignUp";
import SignIn from "./SignIn";
import FadeSlide from "./FadeSlide";

const AccountPage = () => {
  const pageTitle = "Account";
  const [tabIndex, setTabIndex] = useState(0);
  const [prevTab, setPrevTab] = useState(0);

  // Handle tab change
  const handleTabChange = (event, newIndex) => {
    setPrevTab(tabIndex);
    setTabIndex(newIndex);
  };

  // Set page title
  useEffect(() => {
    document.title = pageTitle || "GOS-DEV";
  }, [pageTitle]);

  return (
    <Container
      maxWidth="sm"
      sx={{ backgroundColor: "primary.light", my: 4, py: 4, borderRadius: 3 }}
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
        Account
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
        <Paper elevation={4} sx={{ width: "100%", p: 4, borderRadius: 3 }}>
          {/* Tabs */}
          <Tabs
            value={tabIndex}
            onChange={handleTabChange}
            centered
            sx={{ mb: 3 }}
          >
            <Tab label="Sign Up" value={0} />
            <Tab label="Sign In" value={1} />
          </Tabs>

          {/* Animated Form */}
          <Box sx={{ minHeight: "500px", position: "relative" }}>
            {tabIndex === 0 && (
              <FadeSlide direction={tabIndex > prevTab ? "right" : "left"}>
                <SignUp />
              </FadeSlide>
            )}
            {tabIndex === 1 && (
              <FadeSlide direction={tabIndex > prevTab ? "right" : "left"}>
                <SignIn />
              </FadeSlide>
            )}
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default AccountPage;
