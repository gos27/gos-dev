import React, { useState } from "react";
import { NavLink, useLocation, Link as RouterLink } from "react-router-dom";
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  SwipeableDrawer,
  Toolbar,
  Typography,
  Link,
  useScrollTrigger,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import { ChevronRightOutlined } from "@mui/icons-material";
import navImage from "../../assets/images/logo.jpg";

const drawerWidth = 240;

const navItems = [
  { link: "/", label: "Home" },
  { link: "/about", label: "About" },
  { link: "/services", label: "Services" },
  { link: "/projects", label: "Projects" },
  { link: "/account", label: "Account" },
  { link: "/contact", label: "Contact" },
];

const StyledNavButton = styled(Button)(({ theme }) => ({
  color: "#eee",
  "&.active": {
    backgroundColor: theme.palette.primary.light,
    color: "#fff",
  },
}));

function ElevationScroll({ children }) {
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 10 });
  return React.cloneElement(children, {
    elevation: trigger ? 4 : 0,
  });
}

const NavBar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const getPageName = () =>
    navItems.find((n) => n.link === location.pathname)?.label || "";

  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

  return (
    <>
      <ElevationScroll>
        <AppBar>
          <Container maxWidth="lg" sx={{ borderRadius: 3 }}>
            <Toolbar>
              <IconButton
                color="inherit"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 3, display: { sm: "none" } }}
              >
                <MenuIcon />
              </IconButton>

              <Link
                component={RouterLink}
                to="/"
                sx={{
                  display: { xs: "none", sm: "flex" },
                  alignItems: "center",
                  flexGrow: 1,
                }}
              >
                <img src={navImage} alt="logo" width="50" />
              </Link>

              <Typography
                variant="h6"
                color="#fff"
                sx={{
                  flexGrow: 1,
                  display: { xs: "block", sm: "none" },
                  textTransform: "uppercase",
                }}
              >
                {getPageName()}
              </Typography>

              <Box sx={{ display: { xs: "none", sm: "flex" } }}>
                {navItems.map((item) => (
                  <StyledNavButton
                    key={item.label}
                    component={NavLink}
                    to={item.link}
                    className={({ isActive }) => (isActive ? "active" : "")}
                    sx={{ margin: 1, fontSize: "0.9rem" }}
                  >
                    {item.label}
                  </StyledNavButton>
                ))}
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </ElevationScroll>

      <SwipeableDrawer
        anchor="left"
        open={mobileOpen}
        onOpen={() => setMobileOpen(true)}
        onClose={() => setMobileOpen(false)}
        sx={{ "& .MuiDrawer-paper": { width: drawerWidth } }}
      >
        <Box
          sx={{
            textAlign: "center",
            bgcolor: "primary.main",
            height: "100%",
            color: "#fff",
          }}
        >
          <Typography sx={{ p: 2 }}>Menu</Typography>
          <Divider />
          <List>
            {navItems.map((item) => (
              <ListItem key={item.label} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={item.link}
                  onClick={handleDrawerToggle}
                  sx={(theme) => ({
                    "&.active": {
                      backgroundColor: theme.palette.primary.light,
                      fontWeight: "bold",
                    },
                  })}
                >
                  <ListItemText primary={item.label} />
                  <ChevronRightOutlined />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </SwipeableDrawer>
    </>
  );
};

export default NavBar;
