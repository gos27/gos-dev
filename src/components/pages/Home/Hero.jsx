import React, { useRef } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  Typography,
  useMediaQuery,
  useTheme,
  IconButton,
} from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const heroSlides = [
  {
    title: "Build Modern Web Applications",
    description:
      "Craft lightning-fast and scalable web apps using cutting-edge JavaScript frameworks and clean code principles.",
    button: "About US",
    image:
      "https://images.unsplash.com/photo-1521791055366-0d553872125f?q=80&w=2070&auto=format&fit=crop",
    link: "/about",
  },
  {
    title: "Professional Software Development",
    description:
      "From frontend UI to backend APIs, I deliver robust, maintainable, and user-centered digital solutions.",
    button: "See Projects",
    image:
      "https://images.unsplash.com/photo-1551033406-611cf9a28f67?q=80&w=2070&auto=format&fit=crop",
    link: "/projects",
  },
  {
    title: "Creative Problem Solving",
    description:
      "I transform ideas into functional and elegant software products through innovation and technical precision.",
    button: "Explore Services",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
    link: "/services",
  },
  {
    title: "Collaboration & Support",
    description:
      "I work closely with teams and clients to bring visions to life and ensure every project succeeds from start to finish.",
    button: "Contact Me",
    image:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=2070&auto=format&fit=crop",
    link: "/contact",
  },
];

const Hero = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const swiperRef = useRef(null);

  return (
    <Container
      maxWidth="lg"
      sx={{
        p: 4,
        mb: { xs: 3, md: 6 },
        backgroundColor: "primary.light",
        borderRadius: 3,
      }}
    >
      <Box sx={{ position: "relative" }}>
        {/* Swiper Slider */}
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          modules={[Autoplay, EffectFade, Navigation]}
          slidesPerView={1}
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          effect="fade"
          speed={700}
          // navigation
        >
          {heroSlides.map((slide, idx) => (
            <SwiperSlide key={idx}>
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  height: isMobile ? "65vh" : "85vh",
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                {/* Background Image */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />

                {/* Dark overlay */}
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    bgcolor: "rgba(0,0,0,0.45)",
                  }}
                />

                {/* Slide Content */}
                <Box
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    textAlign: "center",
                    color: "#fff",
                    maxWidth: "650px",
                    px: 3,
                    animation: "fadeIn 1.2s ease",
                  }}
                >
                  <Typography
                    variant={isMobile ? "h4" : "h3"}
                    sx={{ fontWeight: 700 }}
                  >
                    {slide.title}
                  </Typography>
                  <Typography
                    sx={{
                      my: 2,
                      fontSize: isMobile ? "1rem" : "1.3rem",
                      lineHeight: 1.5,
                    }}
                  >
                    {slide.description}
                  </Typography>
                  <Button
                    component={Link}
                    to={slide.link}
                    variant="contained"
                    sx={{
                      bgcolor: "primary.light",
                      px: 4,
                      py: 1.5,
                      fontSize: isMobile ? "1rem" : "1.2rem",
                      "&:hover": { bgcolor: "primary.main", color: "#000" },
                    }}
                  >
                    {slide.button}
                  </Button>
                </Box>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Arrows */}
        {!isMobile && (
          <>
            <IconButton
              onClick={() => swiperRef.current?.slidePrev()}
              sx={{
                position: "absolute",
                top: "50%",
                left: 15,
                transform: "translateY(-50%)",
                color: "#fff",
                zIndex: 10,
              }}
            >
              <KeyboardArrowLeftIcon sx={{ fontSize: 60 }} />
            </IconButton>
            <IconButton
              onClick={() => swiperRef.current?.slideNext()}
              sx={{
                position: "absolute",
                top: "50%",
                right: 15,
                transform: "translateY(-50%)",
                color: "#fff",
                zIndex: 10,
              }}
            >
              <KeyboardArrowRightIcon sx={{ fontSize: 60 }} />
            </IconButton>
          </>
        )}
      </Box>

      {/* Fade-in keyframe */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </Container>
  );
};

export default Hero;
