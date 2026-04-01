// src/components/About.jsx
import React from 'react';
import { Box, Container, Typography, Grid, Stack, Divider } from '@mui/material';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import EnergySavingsLeafIcon from '@mui/icons-material/EnergySavingsLeaf';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const pillars = [
  {
    icon: <EmojiObjectsIcon sx={{ fontSize: 20 }} />,
    title: 'Meticulous Craft',
    desc: 'Every job is approached with precision and care — no shortcuts, no compromises.',
  },
  {
    icon: <EnergySavingsLeafIcon sx={{ fontSize: 20 }} />,
    title: 'Eco-Conscious',
    desc: 'We use only certified, non-toxic products that are safe for your family and the planet.',
  },
  {
    icon: <AccessTimeIcon sx={{ fontSize: 20 }} />,
    title: 'Always Reliable',
    desc: 'We show up on time, every time. Your schedule and peace of mind come first.',
  },
];

export default function About() {
  return (
    <Box
      id="about"
      sx={{
        py: { xs: 10, md: 14 },
        background: '#0D3B2E',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 6, md: 10 }} alignItems="center">
          {/* Image column */}
          <Grid item xs={12} md={5}>
            <Box sx={{ position: 'relative' }}>
              {/* Main image */}
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800&q=80"
                alt="Professional cleaning team"
                sx={{
                  width: '100%',
                  height: { xs: 300, md: 480 },
                  objectFit: 'cover',
                  display: 'block',
                }}
              />

              {/* Badge overlay */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: { xs: -20, md: -28 },
                  right: { xs: 16, md: -28 },
                  background: '#C8A96E',
                  p: { xs: 2.5, md: 3.5 },
                  minWidth: 140,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontSize: { xs: '2.4rem', md: '3rem' },
                    fontWeight: 500,
                    color: '#0D3B2E',
                    lineHeight: 1,
                  }}
                >
                  12+
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.65rem',
                    letterSpacing: '0.12em',
                    color: '#0D3B2E',
                    fontWeight: 600,
                    mt: 0.5,
                  }}
                >
                  YEARS OF EXCELLENCE
                </Typography>
              </Box>

              {/* Decorative border */}
              <Box
                sx={{
                  position: 'absolute',
                  top: -12,
                  left: -12,
                  right: 12,
                  bottom: 12,
                  border: '1px solid rgba(200,169,110,0.25)',
                  zIndex: -1,
                  display: { xs: 'none', md: 'block' },
                }}
              />
            </Box>
          </Grid>

          {/* Text column */}
          <Grid item xs={12} md={7} sx={{ mt: { xs: 4, md: 0 } }}>
            <Typography
              variant="overline"
              sx={{ color: '#C8A96E', letterSpacing: '0.22em', display: 'block', mb: 2 }}
            >
              Our Story
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2.2rem', md: '3rem' },
                color: '#F5F0E8',
                lineHeight: 1.1,
                mb: 3,
              }}
            >
              Where Precision
              <br />
              Meets{' '}
              <Box component="span" sx={{ color: '#C8A96E', fontStyle: 'italic' }}>
                Passion
              </Box>
            </Typography>

            <Divider sx={{ borderColor: 'rgba(200,169,110,0.2)', mb: 3, width: 60 }} />

            <Typography
              variant="body1"
              sx={{ color: 'rgba(245,240,232,0.72)', mb: 2.5, fontSize: '1rem' }}
            >
              Founded in 2012, Innovus Cleaning was born from a simple belief: that a clean 
              environment profoundly improves quality of life. We started with a small team 
              and a commitment to never cutting corners.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: 'rgba(245,240,232,0.72)', mb: 5, fontSize: '1rem' }}
            >
              Today, we serve hundreds of homes and businesses across the region — each one 
              treated with the same attention to detail we offered our very first client. 
              Our team of trained, background-checked professionals uses only premium 
              eco-certified products for results that are as safe as they are spotless.
            </Typography>

            {/* Pillars */}
            <Stack spacing={3.5}>
              {pillars.map((p, i) => (
                <Box key={i} sx={{ display: 'flex', gap: 2.5, alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      flexShrink: 0,
                      width: 42,
                      height: 42,
                      border: '1px solid rgba(200,169,110,0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#C8A96E',
                    }}
                  >
                    {p.icon}
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: '"DM Sans", sans-serif',
                        fontWeight: 500,
                        fontSize: '0.95rem',
                        color: '#F5F0E8',
                        mb: 0.5,
                      }}
                    >
                      {p.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(245,240,232,0.58)', fontSize: '0.87rem' }}>
                      {p.desc}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
