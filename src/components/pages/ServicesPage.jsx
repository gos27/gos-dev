import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardMedia,
  Container,
  Grid,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import CodeIcon from "@mui/icons-material/Code";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import StorageIcon from "@mui/icons-material/Storage";
import BugReportIcon from "@mui/icons-material/BugReport";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import CloudIcon from "@mui/icons-material/Cloud";
import { scale } from "framer-motion";

const serviceContent = [
  {
    title: "Web Development",
    description:
      "Custom-built websites and applications using modern tools like React, Node.js, and Firebase. Clean, optimized, and scalable code guaranteed.",
    icon: <CodeIcon sx={{ fontSize: 60, color: "#fff" }} />,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "UI/UX Design",
    description:
      "Beautiful, user-friendly interfaces designed with precision. Perfect balance between aesthetics and functionality.",
    icon: <DesignServicesIcon sx={{ fontSize: 60, color: "#fff" }} />,
    image:
      "https://images.unsplash.com/photo-1521791055366-0d553872125f?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Backend Development",
    description:
      "API creation, authentication systems, and secure databases. Reliable server-side logic tailored to your project needs.",
    icon: <StorageIcon sx={{ fontSize: 60, color: "#fff" }} />,
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Mobile Optimization",
    description:
      "Fully responsive and mobile-friendly designs ensuring smooth performance on any device.",
    icon: <PhoneIphoneIcon sx={{ fontSize: 60, color: "#fff" }} />,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Bug Fixing & Maintenance",
    description:
      "Need something repaired or improved? I fix issues, optimize performance, and provide long-term project support.",
    icon: <BugReportIcon sx={{ fontSize: 60, color: "#fff" }} />,
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Cloud Integration",
    description:
      "Deploy your applications with secure and scalable cloud platforms like Firebase, Vercel, and AWS.",
    icon: <CloudIcon sx={{ fontSize: 60, color: "#fff" }} />,
    image:
      "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=2070&auto=format&fit=crop",
  },
];
const ServicesPage = () => {
  const pageTitle = "Services";

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    document.title = pageTitle || "GOS-DEV";
  });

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
          Service
        </Typography>
        <Typography
          variant={isMobile ? "body2" : "body1"}
          sx={{ m: 2, px: 8, maxWidth: isMobile ? "600px" : "auto" }}
        >
          From design to deployment, we provide comprehensive software solutions
          that help businesses grow and stay ahead.
        </Typography>

        {/* GRID SERVICE */}
        <Grid container spacing={4}>
          {serviceContent.map((service, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  backgroundColor: "primary.dark",
                  color: "#fff",
                  borderRadius: 3,
                  overflow: "hidden",
                  boxShadow: 4,
                  transition: "0.3s",
                  "&:hover": { transform: "scale(1.03)", boxShadow: 10 },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  width="100%"
                  image={service.image}
                  alt={service.title}
                  sx={{ objectFit: "cover" }}
                />

                <Grid
                  container
                  spacing={3}
                  justifyContent="center"
                  alignItems="center"
                  sx={{ p: 3 }}
                  width="100%"
                >
                  {/* Icon */}
                  <Box sx={{ textAlign: "center", mb: 2 }}>{service.icon}</Box>

                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    sx={{ mb: 1, textAlign: "center" }}
                  >
                    {service.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ opacity: 0.9, textAlign: "center" }}
                  >
                    {service.description}
                  </Typography>
                </Grid>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* CTA */}
        <Box
          sx={{
            my: 6,
            textAlign: "center",
            py: 4,
            backgroundColor: "primary.main",
            color: "#fff",
            borderRadius: 2,
          }}
        >
          <Typography
            variant={isMobile ? "h6" : "h3"}
            fontWeight="bold"
            color="#fff"
          >
            Ready to Start Your Project?
          </Typography>

          <Typography variant={isMobile ? "body2" : "body1"} sx={{ mt: 2 }}>
            Let’s build a powerful, modern solution tailored to your business.
          </Typography>

          <Button
            variant="contained"
            color="secondary.main"
            size="large"
            sx={{
              mt: 3,
              bgcolor: "primary.main",
              color: "#fff",
              "&:hover": { bgcolor: "primary.dark", color: "#ddd" },
            }}
            component={Link}
            to="/contact"
          >
            Contact US
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default ServicesPage;
