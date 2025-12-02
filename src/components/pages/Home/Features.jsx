import React, { useState } from "react";
import { Box, Grid, Typography, useTheme, useMediaQuery } from "@mui/material";

const featuresItems = [
  {
    title: "🚀 Fast & Responsive",
    description:
      "Lightning-fast performance with seamless responsiveness across all devices.",
  },
  {
    title: "🎨 Modern UI/UX",
    description:
      "Intuitive, visually appealing, and user-friendly interfaces for an enhanced experience.",
  },
  {
    title: "🔒 Secure & Reliable",
    description:
      "Industry-standard security measures ensuring data protection and reliability.",
  },
  {
    title: "🏆 Exceptional App Design",
    description:
      "Crafting unique, high-quality applications tailored to your needs.",
  },
];

const Features = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Box
      sx={{
        backgroundColor: "primary.dark",
        p: 3,
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 3,
      }}
    >
      <Typography
        variant={isMobile ? "h4" : "h2"}
        sx={{
          textAlign: "center",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
          textTransform: "uppercase",
        }}
      >
        Our Features
      </Typography>
      <Grid container spacing={6}>
        {featuresItems.map((feature, index) => (
          <Grid xs={12} sm={6} md={4} key={index} sx={{ mx: "auto" }}>
            <Box
              sx={{
                width: isMobile ? "250px" : "300px",
                fontSize: isMobile ? "1rem" : "1.2rem",
                mx: "auto",
                minHeight: "250px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                p: 3,
                textAlign: "center",
                borderRadius: 2,
                boxShadow: 3,
                bgcolor: "primary.light",
                transition: "0.3s",
                "&:hover": { boxShadow: 6, transform: "translateY(-10px)" },
                color: "#fff",
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
                {feature.title}
              </Typography>
              <Typography
                variant="boby2"
                color="textSecondary"
                sx={{ color: "#fff" }}
              >
                {feature.description}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Features;
