// src/components/Footer.jsx
import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Divider,
  IconButton,
  Stack,
  Link,
} from "@mui/material";
import CleaningServicesIcon from "@mui/icons-material/CleaningServices";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";

const footerLinks = {
  Services: [
    "Residential",
    "Commercial",
    "Deep Clean",
    "Laundry & Linen",
    "Outdoor",
    "Post-Event",
  ],
  Company: ["About Us", "Our Team", "Careers", "Press", "Contact"],
  Support: ["FAQ", "Booking", "Pricing", "Privacy Policy", "Terms of Service"],
};

const socials = [
  { icon: <FacebookIcon fontSize="small" />, label: "Facebook" },
  { icon: <InstagramIcon fontSize="small" />, label: "Instagram" },
  { icon: <TwitterIcon fontSize="small" />, label: "Twitter" },
  { icon: <LinkedInIcon fontSize="small" />, label: "LinkedIn" },
];

export default function Footer() {
  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Box sx={{ background: "#0A0A0A", pt: { xs: 8, md: 10 }, pb: 4 }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 6 }} sx={{ mb: 7 }}>
          {/* Brand column */}
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.2,
                mb: 3,
                cursor: "pointer",
              }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  background: "#0D3B2E",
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
                    fontSize: "1.1rem",
                    color: "#F5F0E8",
                    lineHeight: 1,
                    letterSpacing: "0.02em",
                  }}
                >
                  INNOVUS
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"DM Sans", sans-serif',
                    fontWeight: 300,
                    fontSize: "0.58rem",
                    color: "#5A5A5A",
                    letterSpacing: "0.22em",
                    lineHeight: 1,
                    mt: 0.3,
                  }}
                >
                  CLEANING
                </Typography>
              </Box>
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: "rgba(245,240,232,0.45)",
                lineHeight: 1.8,
                mb: 4,
                maxWidth: 280,
              }}
            >
              Meticulous, eco-conscious cleaning for homes and businesses.
              Setting the standard since 2012.
            </Typography>

            {/* Social icons */}
            <Stack direction="row" spacing={1}>
              {socials.map((s) => (
                <IconButton
                  key={s.label}
                  aria-label={s.label}
                  size="small"
                  sx={{
                    border: "1px solid rgba(245,240,232,0.1)",
                    color: "rgba(245,240,232,0.4)",
                    borderRadius: 0,
                    width: 36,
                    height: 36,
                    "&:hover": {
                      background: "#C8A96E",
                      borderColor: "#C8A96E",
                      color: "#0D3B2E",
                    },
                    transition: "all 0.25s ease",
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <Grid item xs={6} sm={4} md={2.5} key={category}>
              <Typography
                sx={{
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  color: "#C8A96E",
                  mb: 2.5,
                  fontWeight: 500,
                }}
              >
                {category.toUpperCase()}
              </Typography>
              <Stack spacing={1.5}>
                {links.map((link) => (
                  <Link
                    key={link}
                    href="#"
                    underline="none"
                    sx={{
                      color: "rgba(245,240,232,0.45)",
                      fontSize: "0.83rem",
                      fontWeight: 300,
                      transition: "color 0.2s ease",
                      "&:hover": { color: "#F5F0E8" },
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      const id = link.toLowerCase().replace(/\s/g, "");
                      const map = {
                        residential: "#services",
                        commercial: "#services",
                        deepclean: "#services",
                        "laundry&linen": "#services",
                        outdoor: "#services",
                        "post-event": "#services",
                        aboutus: "#about",
                        contact: "#contact",
                      };
                      if (map[id]) handleNavClick(map[id]);
                    }}
                  >
                    {link}
                  </Link>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ borderColor: "rgba(245,240,232,0.07)", mb: 4 }} />

        {/* Bottom row */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "center", sm: "center" },
            gap: 2,
            textAlign: { xs: "center", sm: "left" },
          }}
        >
          <Typography
            sx={{
              fontSize: "0.75rem",
              color: "rgba(245,240,232,0.25)",
              fontWeight: 300,
            }}
          >
            © {new Date().getFullYear()} Abbsium. All rights reserved.
          </Typography>
          <Box
            sx={{
              display: "flex",
              gap: 0.5,
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                width: 20,
                height: 1,
                background: "rgba(200,169,110,0.4)",
              }}
            />
            <Typography
              sx={{
                fontSize: "0.68rem",
                color: "rgba(245,240,232,0.2)",
                letterSpacing: "0.15em",
                px: 1,
              }}
            >
              CRAFTED WITH CARE · JACKSONVILLE, FL
            </Typography>
            <Box
              sx={{
                width: 20,
                height: 1,
                background: "rgba(200,169,110,0.4)",
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
