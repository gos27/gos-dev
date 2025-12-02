import React, { useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import DataTable from "./DataTable";

const ProjectPage = () => {
  const pageTitle = "Projects";

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    document.title = pageTitle || "GOS - DEV";
  }, [pageTitle]);

  return (
    <Container
      maxWidth="md"
      sx={{ backgroundColor: "primary.light", my: 4, py: 4, borderRadius: 3 }}
    >
      <Box
        sx={{
          textAlign: "center",
          // py: 6,
          bgcolor: "primary.light",
          borderRadius: 2,
          height: "auto",
        }}
      >
        <Typography
          variant={isMobile ? "h6" : "h3"}
          color="#fff"
          backgroundColor="primary.main"
          borderRadius={3}
          m={isMobile ? 1 : 3}
          p={isMobile ? 1 : 3}
          fontWeight="bold"
          height={60}
          sx={{
            textAlign: "center",
            textTransform: "uppercase",
          }}
        >
          Project Data
        </Typography>
        <DataTable />
      </Box>
    </Container>
  );
};

export default ProjectPage;
