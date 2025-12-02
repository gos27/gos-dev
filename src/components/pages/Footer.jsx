import React from "react";
import { Box, Container, Typography, IconButton, Stack } from "@mui/material";
import {
  Facebook,
  Twitter,
  GitHub,
  LinkedIn,
  Email,
} from "@mui/icons-material";

const Footer = () => {
  const socialLinks = [
    { icon: Email, href: "mailto:aboladegos@gmail.com", label: "Email" },
    {
      icon: Facebook,
      href: "https://www.facebook.com/gos27",
      label: "Facebook",
    },
    { icon: Twitter, href: "https://x.com/gos027", label: "Twitter" },
    { icon: GitHub, href: "https://github.com/gos27", label: "GitHub" },
    {
      icon: LinkedIn,
      href: "https://linkedin.com/in/gos27",
      label: "LinkedIn",
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "primary.main",
        color: "primary.contrastText",
        py: { xs: 2, sm: 3 },
        mt: "auto",
        borderRadius: 3,
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          gap: { xs: 1, sm: 2 },
        }}
      >
        <Typography variant="body2" align="center">
          © {new Date().getFullYear()} GOS-DEV. All rights reserved.
        </Typography>

        <Stack direction="row" spacing={1}>
          {socialLinks.map((link, index) => (
            <IconButton
              key={index}
              href={link.href}
              target={link.href.startsWith("mailto:") ? "_self" : "_blank"}
              rel={
                link.href.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              aria-label={link.label}
              sx={{
                color: "primary.contrastText",
                transition: "color 0.3s",
                "&:hover": {
                  color: "secondary.light",
                  backgroundColor: "transparent",
                },
              }}
            >
              <link.icon />
            </IconButton>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
