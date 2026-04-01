// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Container,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import CleaningServicesIcon from "@mui/icons-material/CleaningServices";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setDrawerOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ── ESTADO INICIAL: barra transparente sobre el hero verde ── */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1200,
          opacity: scrolled ? 0 : 1,
          pointerEvents: scrolled ? "none" : "auto",
          transition: "opacity 0.35s ease",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              py: 2.5,
            }}
          >
            {/* Logo — blanco sobre hero oscuro */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.2,
                cursor: "pointer",
              }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  border: "1px solid rgba(200,169,110,0.6)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CleaningServicesIcon sx={{ color: "#C8A96E", fontSize: 20 }} />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontWeight: 600,
                    fontSize: "1.25rem",
                    color: "#F5F0E8",
                    lineHeight: 1,
                    letterSpacing: "0.04em",
                  }}
                >
                  INNOVUS
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"DM Sans", sans-serif',
                    fontWeight: 300,
                    fontSize: "0.58rem",
                    color: "rgba(245,240,232,0.55)",
                    letterSpacing: "0.24em",
                    lineHeight: 1,
                    mt: 0.3,
                  }}
                >
                  CLEANING
                </Typography>
              </Box>
            </Box>

            {/* Links desktop */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: 0.5,
              }}
            >
              {navLinks.map((link) => (
                <Button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  sx={{
                    color: "rgba(245,240,232,0.8)",
                    fontSize: "0.72rem",
                    letterSpacing: "0.12em",
                    fontWeight: 400,
                    px: 2.5,
                    py: 1,
                    borderRadius: 0,
                    position: "relative",
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      bottom: 6,
                      left: "50%",
                      transform: "translateX(-50%) scaleX(0)",
                      width: "60%",
                      height: "1px",
                      background: "#C8A96E",
                      transition: "transform 0.3s ease",
                    },
                    "&:hover::after": {
                      transform: "translateX(-50%) scaleX(1)",
                    },
                    "&:hover": { background: "transparent", color: "#F5F0E8" },
                  }}
                >
                  {link.label}
                </Button>
              ))}
              <Button
                onClick={() => handleNavClick("#contact")}
                sx={{
                  ml: 2,
                  fontSize: "0.7rem",
                  px: 3,
                  py: 1.2,
                  borderRadius: 0,
                  border: "1px solid rgba(200,169,110,0.5)",
                  color: "#C8A96E",
                  letterSpacing: "0.1em",
                  "&:hover": {
                    background: "#C8A96E",
                    color: "#0D3B2E",
                    borderColor: "#C8A96E",
                  },
                  transition: "all 0.25s ease",
                }}
              >
                Get a Quote
              </Button>
            </Box>

            {/* Hamburger mobile */}
            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{ display: { xs: "flex", md: "none" }, color: "#F5F0E8" }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Container>
      </Box>

      {/* ── ESTADO SCROLL: burbuja flotante centrada ── */}
      <Box
        sx={{
          position: "fixed",
          top: 16,
          left: "50%",
          transform: scrolled
            ? "translateX(-50%) translateY(0) scale(1)"
            : "translateX(-50%) translateY(-80px) scale(0.95)",
          zIndex: 1200,
          opacity: scrolled ? 1 : 0,
          pointerEvents: scrolled ? "auto" : "none",
          transition: "all 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)",
          width: { xs: "calc(100% - 32px)", sm: "auto" },
          maxWidth: 720,
          minWidth: { sm: 540 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "rgba(13,59,46,0.96)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(200,169,110,0.22)",
            borderRadius: "100px",
            px: { xs: 2, sm: 3 },
            py: 1.1,
            boxShadow:
              "0 8px 36px rgba(13,59,46,0.4), 0 2px 10px rgba(0,0,0,0.25)",
            gap: 1,
          }}
        >
          {/* Logo mini dentro burbuja */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
              flexShrink: 0,
            }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <Box
              sx={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: "#C8A96E",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CleaningServicesIcon sx={{ color: "#0D3B2E", fontSize: 15 }} />
            </Box>
            <Typography
              sx={{
                fontFamily: '"Cormorant Garamond", serif',
                fontWeight: 600,
                fontSize: "0.9rem",
                color: "#F5F0E8",
                letterSpacing: "0.06em",
                display: { xs: "none", sm: "block" },
              }}
            >
              INNOVUS
            </Typography>
          </Box>

          {/* Links dentro burbuja — solo desktop */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              flex: 1,
              justifyContent: "center",
            }}
          >
            {navLinks.map((link) => (
              <Button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                sx={{
                  color: "rgba(245,240,232,0.72)",
                  fontSize: "0.67rem",
                  letterSpacing: "0.1em",
                  fontWeight: 400,
                  px: 1.8,
                  py: 0.8,
                  borderRadius: "100px",
                  minWidth: "auto",
                  "&:hover": {
                    background: "rgba(200,169,110,0.14)",
                    color: "#C8A96E",
                  },
                  transition: "all 0.2s ease",
                }}
              >
                {link.label}
              </Button>
            ))}
          </Box>

          {/* CTA + hamburger mobile */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flexShrink: 0,
            }}
          >
            <Button
              onClick={() => handleNavClick("#contact")}
              sx={{
                display: { xs: "none", sm: "flex" },
                background: "#C8A96E",
                color: "#0D3B2E",
                fontSize: "0.64rem",
                letterSpacing: "0.1em",
                fontWeight: 600,
                px: 2.5,
                py: 0.85,
                borderRadius: "100px",
                "&:hover": { background: "#D9C08F", transform: "scale(1.04)" },
                transition: "all 0.2s ease",
              }}
            >
              Get a Quote
            </Button>

            <IconButton
              onClick={() => setDrawerOpen(true)}
              size="small"
              sx={{
                display: { xs: "flex", md: "none" },
                color: "rgba(245,240,232,0.8)",
                width: 32,
                height: 32,
              }}
            >
              <MenuIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      </Box>

      {/* ── DRAWER MOBILE ── */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            background: "#071F18",
            px: 3,
            py: 4,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
            <Box
              sx={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: "#C8A96E",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CleaningServicesIcon sx={{ color: "#0D3B2E", fontSize: 16 }} />
            </Box>
            <Typography
              sx={{
                fontFamily: '"Cormorant Garamond", serif',
                fontWeight: 600,
                fontSize: "1rem",
                color: "#F5F0E8",
                letterSpacing: "0.05em",
              }}
            >
              INNOVUS CLEANING
            </Typography>
          </Box>
          <IconButton
            onClick={() => setDrawerOpen(false)}
            sx={{ color: "rgba(245,240,232,0.5)" }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: "rgba(200,169,110,0.2)", mb: 3 }} />

        <List disablePadding>
          {navLinks.map((link) => (
            <ListItem
              key={link.label}
              disablePadding
              onClick={() => handleNavClick(link.href)}
              sx={{
                py: 1.6,
                borderBottom: "1px solid rgba(245,240,232,0.06)",
                cursor: "pointer",
                transition: "all 0.2s",
                "&:hover": { pl: 1 },
              }}
            >
              <ListItemText
                primary={link.label}
                primaryTypographyProps={{
                  sx: {
                    fontFamily: '"DM Sans", sans-serif',
                    fontWeight: 300,
                    fontSize: "0.9rem",
                    letterSpacing: "0.1em",
                    color: "rgba(245,240,232,0.75)",
                  },
                }}
              />
            </ListItem>
          ))}
        </List>

        <Button
          fullWidth
          onClick={() => handleNavClick("#contact")}
          sx={{
            mt: 4,
            py: 1.8,
            borderRadius: "100px",
            background: "#C8A96E",
            color: "#0D3B2E",
            fontWeight: 600,
            fontSize: "0.72rem",
            letterSpacing: "0.12em",
            "&:hover": { background: "#D9C08F" },
          }}
        >
          Get a Quote
        </Button>
      </Drawer>
    </>
  );
}
