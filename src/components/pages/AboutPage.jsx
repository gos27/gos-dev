import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Collapse,
  Container,
  Grid,
  List,
  ListItem,
  Tab,
  Tabs,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import aboutImage from "../../assets/images/Bolade.png";

const AboutPage = () => {
  const pageTitle = "About";
  const [tabValue, setTabValue] = useState(0);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleTabChange = (_, newValue) => {
    setTabValue(newValue);
  };

  useEffect(() => {
    document.title = pageTitle || "GOS-DEV";
  }, [pageTitle]);

  return (
    <Container
      maxWidth="md"
      sx={{ backgroundColor: "primary.light", my: 2, py: 2, borderRadius: 3 }}
    >
      <Box
        sx={{
          textAlign: "center",
          py: 3,
          backgroundColor: "primary.light",
          color: "#fff",
          borderRadius: 3,
          // mb: 2,
        }}
      >
        <Typography
          variant={isMobile ? "h4" : "h3"}
          color="#fff"
          backgroundColor="primary.main"
          borderRadius={3}
          mb={2}
          pt={3}
          height={60}
          sx={{ textAlign: "center", textTransform: "uppercase" }}
        >
          About Me
        </Typography>
        {/* Main Content */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: { xs: 2, md: 4 },
            bgcolor: "primary.main",
            borderRadius: 3,
            p: { xs: 2, sm: 3 },
          }}
        >
          {/* Image */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Box
              component="img"
              src={aboutImage}
              alt="About"
              sx={{
                width: { xs: 150, sm: 200 },
                height: { xs: 150, sm: 200 },
                borderRadius: 2,
                objectFit: "cover",
              }}
            />
          </Box>

          {/* Text & Tabs */}
          <Box sx={{ flex: 2, color: "primary.contrastText", height: "300px" }}>
            <Typography variant="body1" sx={{ my: 2 }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Id error
              quam, molestias cum, deserunt perspiciatis nisi repellendus cumque
              natus eligendi rem officiis eum animi.
            </Typography>

            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              textColor="inherit"
              indicatorColor="secondary"
              centered={isMobile}
              sx={{
                mb: 2,
                "& .MuiTab-root": {
                  fontWeight: "bold",
                  color: "secondary.contrastText",
                },
                "& .Mui-selected": {
                  bgcolor: "primary.light",
                  color: "primary.contrastText",
                  borderRadius: 1,
                },
              }}
            >
              <Tab label="Education" />
              <Tab label="Skills" />
              <Tab label="Experience" />
            </Tabs>

            {/* Tab Panels */}
            <Box>
              {/* Education */}
              <Collapse in={tabValue === 0} timeout={500} unmountOnExit>
                <List sx={{ color: "primary.contrastText" }}>
                  <ListItem>🎓 2000–2004 FEDPOFFA Staff Sch, OFFA</ListItem>
                  <ListItem>🎓 2004–2006 Math & Stats ND - FEDPOFFA</ListItem>
                  <ListItem>🎓 2009–2011 Math & Stats HND - FEDPOFFA</ListItem>
                </List>
              </Collapse>

              {/* Skills */}
              <Collapse in={tabValue === 1} timeout={500} unmountOnExit>
                <Grid container spacing={1}>
                  {["HTML", "CSS-3", "JavaScript", "Bootstrap"].map((skill) => (
                    <Grid item xs={6} sm={3} key={skill}>
                      <Typography>{skill}</Typography>
                    </Grid>
                  ))}
                  {["Tailwind", "PHP", "React", "Material UI"].map((skill) => (
                    <Grid item xs={6} sm={3} key={skill}>
                      <Typography>{skill}</Typography>
                    </Grid>
                  ))}
                  {["Node.js", "SQLite", "Firebase"].map((skill) => (
                    <Grid item xs={6} sm={3} key={skill}>
                      <Typography>{skill}</Typography>
                    </Grid>
                  ))}
                </Grid>
              </Collapse>

              {/* Experience */}
              <Collapse in={tabValue === 2} timeout={500} unmountOnExit>
                <List sx={{ color: "primary.contrastText" }}>
                  <ListItem>2021–2022 - Web Developer @ Femtech IT</ListItem>
                  <ListItem>2022–2023 - Web Designer @ BrainTech IT</ListItem>
                  <ListItem>
                    2023–Present - Web Developer @ Abolade-GOS
                  </ListItem>
                </List>
              </Collapse>
            </Box>
          </Box>
        </Box>

        {/* Mission Section */}
        <Box
          sx={{
            mt: 4,
            textAlign: "center",
            bgcolor: "primary.main",
            borderRadius: 2,
            py: { xs: 4, sm: 6 },
            px: { xs: 2, sm: 4 },
            color: "primary.contrastText",
          }}
        >
          <Typography variant={isMobile ? "h5" : "h4"} fontWeight="bold">
            🎯 Our Mission
          </Typography>
          <Typography
            variant={isMobile ? "body2" : "body1"}
            sx={{ mt: 2, mx: "auto", maxWidth: 600 }}
          >
            Our goal is to provide high-quality services that make a difference.
            Innovation, integrity, and customer satisfaction guide everything we
            do.
          </Typography>
        </Box>

        {/* Call to Action */}
        <Box
          sx={{
            mt: 4,
            textAlign: "center",
            bgcolor: "primary.main",
            borderRadius: 2,
            py: { xs: 4, sm: 6 },
            px: { xs: 2, sm: 4 },
            color: "primary.contrastText",
          }}
        >
          <Typography variant={isMobile ? "h5" : "h4"} fontWeight="bold">
            Join us on our journey
          </Typography>
          <Typography
            variant={isMobile ? "body2" : "body1"}
            sx={{ mt: 2, mb: 3 }}
          >
            Want to work with us? Let's build something amazing together.
          </Typography>
          <Button
            variant="contained"
            component={Link}
            to="/contact"
            sx={{
              bgcolor: "primary.light",
              color: "primary.contrastText",
              "&:hover": {
                bgcolor: "primary.dark",
                color: "secondary.contrastText",
              },
            }}
            size={isMobile ? "medium" : "large"}
          >
            Contact Us
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default AboutPage;
