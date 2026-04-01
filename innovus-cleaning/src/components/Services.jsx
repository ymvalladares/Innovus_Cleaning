// src/components/Services.jsx
import React from 'react';
import {
  Box, Container, Typography, Grid, Card, CardContent,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import BusinessIcon from '@mui/icons-material/Business';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import LocalLaundryServiceIcon from '@mui/icons-material/LocalLaundryService';
import YardIcon from '@mui/icons-material/Yard';
import SecurityIcon from '@mui/icons-material/Security';

const services = [
  {
    icon: <HomeIcon />,
    title: 'Residential Cleaning',
    description:
      'Comprehensive home cleaning tailored to your schedule and standards — from deep cleans to regular maintenance visits.',
  },
  {
    icon: <BusinessIcon />,
    title: 'Commercial Spaces',
    description:
      'Professional office and retail cleaning solutions that keep your workspace pristine and your team productive.',
  },
  {
    icon: <AutoAwesomeIcon />,
    title: 'Deep Cleaning',
    description:
      'Intensive top-to-bottom cleaning that reaches every corner, perfect for move-ins, move-outs, or seasonal refreshes.',
  },
  {
    icon: <LocalLaundryServiceIcon />,
    title: 'Laundry & Linen',
    description:
      'Professional laundering and pressing for bed linens, upholstery, and delicate fabrics with expert care.',
  },
  {
    icon: <YardIcon />,
    title: 'Outdoor & Patio',
    description:
      'Exterior surface cleaning, patio washing, and outdoor furniture care to extend your living space beautifully.',
  },
  {
    icon: <SecurityIcon />,
    title: 'Post-Event Clean',
    description:
      'Swift, thorough cleanup after events, gatherings, or construction — restoring your space to perfect condition.',
  },
];

export default function Services() {
  return (
    <Box
      id="services"
      sx={{
        py: { xs: 10, md: 14 },
        background: '#F9F6F0',
      }}
    >
      <Container maxWidth="lg">
        {/* Section header */}
        <Box sx={{ mb: { xs: 7, md: 9 } }}>
          <Typography
            variant="overline"
            sx={{ color: '#C8A96E', letterSpacing: '0.22em', display: 'block', mb: 2 }}
          >
            What We Offer
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 3, flexWrap: 'wrap' }}>
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: '2.4rem', md: '3.2rem' }, color: '#0D3B2E', lineHeight: 1.1 }}
            >
              Services Built Around
              <br />
              <Box component="span" sx={{ fontStyle: 'italic' }}>Your</Box> Needs
            </Typography>
            <Box
              sx={{
                flex: 1,
                minWidth: 200,
                height: '1px',
                background: 'linear-gradient(90deg, rgba(13,59,46,0.2), transparent)',
                mb: 1.5,
              }}
            />
          </Box>
        </Box>

        <Grid container spacing={3}>
          {services.map((service, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  border: '1px solid rgba(13,59,46,0.08)',
                  background: '#FFFFFF',
                  position: 'relative',
                  overflow: 'visible',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: 'linear-gradient(90deg, #0D3B2E, #C8A96E)',
                    transform: 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform 0.35s ease',
                  },
                  '&:hover::before': {
                    transform: 'scaleX(1)',
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  {/* Icon */}
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      background: 'rgba(13,59,46,0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 3,
                      transition: 'all 0.3s ease',
                      '.MuiCard-root:hover &': {
                        background: '#0D3B2E',
                        color: '#C8A96E',
                      },
                      '& svg': {
                        color: '#0D3B2E',
                        fontSize: 24,
                        transition: 'color 0.3s ease',
                      },
                      '.MuiCard-root:hover & svg': {
                        color: '#C8A96E',
                      },
                    }}
                  >
                    {service.icon}
                  </Box>

                  {/* Index */}
                  <Typography
                    sx={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: '0.8rem',
                      color: 'rgba(200,169,110,0.6)',
                      letterSpacing: '0.1em',
                      mb: 1,
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </Typography>

                  <Typography
                    variant="h6"
                    sx={{
                      fontSize: '1.05rem',
                      fontWeight: 500,
                      color: '#0D3B2E',
                      mb: 1.5,
                      fontFamily: '"DM Sans", sans-serif',
                    }}
                  >
                    {service.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.88rem' }}>
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
