// src/components/Hero.jsx
import React from "react";
import { Box, Container, Typography, Button, Stack } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import VerifiedIcon from "@mui/icons-material/Verified";

const stats = [
  { value: "12+", label: "Years Experience" },
  { value: "3,400+", label: "Happy Clients" },
  { value: "98%", label: "Satisfaction Rate" },
];

export default function Hero() {
  const handleScroll = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Box
      id="hero"
      sx={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "#0D3B2E",
      }}
    >
      {/* Background image with overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1800&q=80",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.18,
        }}
      />

      {/* Gradient overlays */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(13,59,46,0.97) 0%, rgba(7,31,24,0.88) 60%, rgba(13,59,46,0.70) 100%)",
        }}
      />

      {/* Decorative gold line */}
      <Box
        sx={{
          position: "absolute",
          left: 0,
          top: "50%",
          transform: "translateY(-50%)",
          width: 4,
          height: "45%",
          background:
            "linear-gradient(180deg, transparent, #C8A96E, transparent)",
        }}
      />

      {/* Decorative circles */}
      <Box
        sx={{
          position: "absolute",
          right: { xs: -120, md: -60 },
          top: "50%",
          transform: "translateY(-60%)",
          width: { xs: 340, md: 520 },
          height: { xs: 340, md: 520 },
          borderRadius: "50%",
          border: "1px solid rgba(200,169,110,0.12)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          right: { xs: -80, md: -20 },
          top: "50%",
          transform: "translateY(-60%)",
          width: { xs: 240, md: 380 },
          height: { xs: 240, md: 380 },
          borderRadius: "50%",
          border: "1px solid rgba(200,169,110,0.20)",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="lg"
        sx={{ position: "relative", zIndex: 2, py: { xs: 16, md: 0 } }}
      >
        <Box sx={{ maxWidth: { xs: "100%", md: "62%" } }}>
          {/* Overline badge */}
          <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 3 }}>
            <VerifiedIcon sx={{ color: "#C8A96E", fontSize: 16 }} />
            <Typography
              variant="overline"
              sx={{
                color: "#C8A96E",
                letterSpacing: "0.2em",
                fontSize: "0.68rem",
              }}
            >
              Premium Cleaning Services Since 2012
            </Typography>
          </Stack>

          {/* Headline */}
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "3rem", sm: "4rem", md: "5.2rem" },
              color: "#F5F0E8",
              lineHeight: 1.05,
              mb: 3,
              fontWeight: 300,
            }}
          >
            Spaces That{" "}
            <Box
              component="span"
              sx={{ color: "#C8A96E", fontStyle: "italic" }}
            >
              Breathe
            </Box>
            <br />
            Clean.
          </Typography>

          {/* Subheading */}
          <Typography
            variant="body1"
            sx={{
              color: "rgba(245,240,232,0.72)",
              fontSize: { xs: "1rem", md: "1.1rem" },
              maxWidth: 460,
              mb: 5,
              lineHeight: 1.8,
            }}
          >
            Innovus Cleaning delivers meticulous, eco-conscious cleaning for
            homes and commercial spaces — so every surface reflects the standard
            you deserve.
          </Typography>

          {/* CTA Buttons */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            gap={2}
            sx={{ mb: { xs: 8, md: 10 } }}
          >
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              onClick={() => handleScroll("#contact")}
              sx={{
                background: "#C8A96E",
                color: "#0D3B2E",
                "&:hover": {
                  background: "#D9C08F",
                  transform: "translateY(-2px)",
                },
                fontSize: "0.75rem",
                px: 4,
                py: 1.8,
              }}
            >
              Get a Free Quote
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => handleScroll("#services")}
              sx={{
                borderColor: "rgba(245,240,232,0.35)",
                color: "#F5F0E8",
                fontSize: "0.75rem",
                px: 4,
                py: 1.8,
                "&:hover": {
                  borderColor: "rgba(245,240,232,0.65)",
                  background: "rgba(245,240,232,0.06)",
                },
              }}
            >
              Our Services
            </Button>
          </Stack>

          {/* Stats row */}
          <Box
            sx={{
              display: "flex",
              gap: { xs: 4, md: 6 },
              pt: 4,
              borderTop: "1px solid rgba(245,240,232,0.12)",
            }}
          >
            {stats.map((stat, i) => (
              <Box key={i}>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontSize: { xs: "1.8rem", md: "2.2rem" },
                    fontWeight: 500,
                    color: "#C8A96E",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.68rem",
                    letterSpacing: "0.1em",
                    color: "rgba(245,240,232,0.55)",
                    mt: 0.5,
                    fontWeight: 400,
                  }}
                >
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>

      {/* Scroll indicator */}
      <Box
        sx={{
          position: "absolute",
          bottom: 36,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1,
          opacity: 0.5,
          animation: "bounce 2s infinite",
          "@keyframes bounce": {
            "0%, 100%": { transform: "translateX(-50%) translateY(0)" },
            "50%": { transform: "translateX(-50%) translateY(6px)" },
          },
        }}
      >
        <Box
          sx={{
            width: 1,
            height: 48,
            background:
              "linear-gradient(180deg, transparent, rgba(245,240,232,0.5))",
          }}
        />
        <Typography
          sx={{ fontSize: "0.6rem", letterSpacing: "0.2em", color: "#F5F0E8" }}
        >
          SCROLL
        </Typography>
      </Box>
    </Box>
  );
}
