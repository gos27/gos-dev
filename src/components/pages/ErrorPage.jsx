import React from "react";
import { Box, Container, Paper } from "@mui/material";

const ErrorPage = ({ error }) => {
  return (
    <Container maxWidth="lg" sx={{ mt: 8 }}>
      <Box
        sx={{
          textAlign: "center",
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          alignItems: "center",
          minHeight: "60vh",
        }}
      >
        <Paper elevation={2} sx={{ width: "50%", p: 4, borderRadius: 3 }}>
          <h1>404 - Page Not Found</h1>
          <p>The page you are looking for does not exist.</p>
        </Paper>
      </Box>
    </Container>
  );
};

export default ErrorPage;
