import React from "react";
import CountUpModule from "react-countup";
const CountUp = CountUpModule.default;

import CodeIcon from "@mui/icons-material/Code";
import BugReportIcon from "@mui/icons-material/BugReport";
import CloudIcon from "@mui/icons-material/Cloud";
import StorageIcon from "@mui/icons-material/Storage";
import DateRangeIcon from "@mui/icons-material/DateRange";

import {
  Box,
  Container,
  Typography,
  Paper,
  useTheme,
  useMediaQuery,
} from "@mui/material";

const stats = [
  {
    icon: <CodeIcon sx={{ fontSize: 50, color: "#fff" }} />,
    label: "Projects",
    count: 2,
  },
  {
    icon: <BugReportIcon sx={{ fontSize: 50, color: "#fff" }} />,
    label: "Bugs fixed",
    count: 120,
  },
  {
    icon: <CloudIcon sx={{ fontSize: 50, color: "#fff" }} />,
    label: "Deployment",
    count: 8,
  },
  {
    icon: <StorageIcon sx={{ fontSize: 50, color: "#fff" }} />,
    label: "Database",
    count: 2,
  },
  {
    icon: <DateRangeIcon sx={{ fontSize: 50, color: "#fff" }} />,
    label: "Experience",
    count: 4,
  },
];

const Display = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Container
      maxWidth="lg"
      sx={{
        backgroundColor: "primary.dark",
        my: 4,
        py: 4,
        borderRadius: 3,
        width: isMobile ? "400px" : "auto",
      }}
    >
      <Typography
        variant="h4"
        color="#fff"
        backgroundColor="primary.main"
        borderRadius={3}
        mb={4}
        pt={3}
        height={60}
        sx={{
          textAlign: "center",
          textTransform: "uppercase",
          fontSize: isMobile ? "h6" : "h3",
        }}
      >
        Our Statistics
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 3, // spacing between cards
        }}
      >
        {stats.map((stat, index) => (
          <Paper
            key={index}
            elevation={3}
            sx={{
              flex: "1 1 18%", // ~5 per row on large screens
              minWidth: isMobile ? "80%" : "180px", // full width on mobile
              maxWidth: "220px", // optional: limit size on large screens
              p: 4,
              textAlign: "center",
              borderRadius: 3,
              transition: "0.3s",
              "&:hover": { boxShadow: 6, transform: "translateY(-10px)" },
              backgroundColor: "primary.main",
              color: "#fff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Box sx={{ mb: 2 }}>{stat.icon}</Box>

            <Typography
              variant={isMobile ? "h6" : "h5"}
              sx={{ fontWeight: "bold", mb: 1 }}
            >
              {stat.label}
            </Typography>

            <Typography
              variant={isMobile ? "h4" : "h3"}
              sx={{ fontWeight: "bold" }}
            >
              <CountUp end={stat.count} duration={2} enableScrollSpy />
            </Typography>
          </Paper>
        ))}
      </Box>
    </Container>
  );
};

export default Display;
