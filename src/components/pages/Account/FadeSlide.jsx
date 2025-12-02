import React from "react";
import { Box } from "@mui/material";
import { motion } from "framer-motion";

const FadeSlide = ({ children, direction = "left" }) => {
  const offset = direction === "left" ? -30 : 30;

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, x: offset }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      sx={{ width: "100%" }}
    >
      {children}
    </Box>
  );
};

export default FadeSlide;
