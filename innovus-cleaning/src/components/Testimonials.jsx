// src/components/Testimonials.jsx
import React, { useState } from 'react';
import {
  Box, Container, Typography, Grid, Card, CardContent,
  Avatar, Rating, IconButton, Stack,
} from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const testimonials = [
  {
    name: 'Margaret Holloway',
    role: 'Homeowner',
    avatar: 'https://i.pravatar.cc/80?img=47',
    rating: 5,
    review:
      'Innovus has completely changed the way I feel about my home. Their team is professional, thorough, and genuinely cares about the work they do. My house has never felt so clean.',
  },
  {
    name: 'David Chen',
    role: 'Office Manager',
    avatar: 'https://i.pravatar.cc/80?img=33',
    rating: 5,
    review:
      'We have a large open-plan office and Innovus keeps it immaculate every week without disrupting our workflow. The consistency is remarkable — you simply cannot tell where one clean ends and the next begins.',
  },
  {
    name: 'Sophia Reeves',
    role: 'Interior Designer',
    avatar: 'https://i.pravatar.cc/80?img=56',
    rating: 5,
    review:
      'As someone who works with premium spaces daily, my standards are high. Innovus exceeds them every single time. Their attention to detail around delicate surfaces and materials is genuinely impressive.',
  },
  {
    name: 'James Okafor',
    role: 'Restaurant Owner',
    avatar: 'https://i.pravatar.cc/80?img=12',
    rating: 5,
    review:
      'We brought Innovus in for a post-renovation deep clean before our grand reopening. The results were extraordinary — spotless from ceiling to floor. Our guests noticed immediately.',
  },
  {
    name: 'Annabelle Torres',
    role: 'Property Manager',
    avatar: 'https://i.pravatar.cc/80?img=44',
    rating: 5,
    review:
      "Managing multiple properties means I need a cleaning partner I can fully trust. Innovus is that partner — reliable, communicative, and their results speak for themselves at every turnover.",
  },
  {
    name: 'Robert Finley',
    role: 'Homeowner',
    avatar: 'https://i.pravatar.cc/80?img=7',
    rating: 5,
    review:
      'Three years and counting. Innovus has been cleaning our home every two weeks and the quality has never dipped. That kind of consistency is rare and we are truly grateful for it.',
  },
];

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(testimonials.length / perPage);
  const visible = testimonials.slice(page * perPage, page * perPage + perPage);

  return (
    <Box
      id="testimonials"
      sx={{ py: { xs: 10, md: 14 }, background: '#F9F6F0' }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'flex-end' },
            mb: { xs: 6, md: 8 },
            gap: 3,
          }}
        >
          <Box>
            <Typography
              variant="overline"
              sx={{ color: '#C8A96E', letterSpacing: '0.22em', display: 'block', mb: 2 }}
            >
              Client Voices
            </Typography>
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, color: '#0D3B2E', lineHeight: 1.1 }}
            >
              What Our Clients
              <br />
              <Box component="span" sx={{ fontStyle: 'italic' }}>Say About Us</Box>
            </Typography>
          </Box>

          {/* Pagination controls */}
          <Stack direction="row" spacing={1}>
            <IconButton
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              sx={{
                border: '1px solid rgba(13,59,46,0.2)',
                borderRadius: 0,
                width: 44,
                height: 44,
                '&:hover': { background: '#0D3B2E', color: '#F5F0E8', borderColor: '#0D3B2E' },
                '&.Mui-disabled': { opacity: 0.3 },
              }}
            >
              <ArrowBackIcon fontSize="small" />
            </IconButton>
            <IconButton
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page === totalPages - 1}
              sx={{
                border: '1px solid rgba(13,59,46,0.2)',
                borderRadius: 0,
                width: 44,
                height: 44,
                '&:hover': { background: '#0D3B2E', color: '#F5F0E8', borderColor: '#0D3B2E' },
                '&.Mui-disabled': { opacity: 0.3 },
              }}
            >
              <ArrowForwardIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Box>

        <Grid container spacing={3}>
          {visible.map((t, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  border: '1px solid rgba(13,59,46,0.08)',
                  background: '#FFFFFF',
                  p: 1,
                  animation: 'fadeIn 0.4s ease',
                  '@keyframes fadeIn': {
                    from: { opacity: 0, transform: 'translateY(10px)' },
                    to: { opacity: 1, transform: 'translateY(0)' },
                  },
                }}
              >
                <CardContent sx={{ p: 3.5 }}>
                  {/* Quote icon */}
                  <FormatQuoteIcon
                    sx={{ color: 'rgba(200,169,110,0.3)', fontSize: 48, mb: 1, mt: -1, ml: -1 }}
                  />

                  <Rating
                    value={t.rating}
                    readOnly
                    size="small"
                    sx={{
                      mb: 2.5,
                      '& .MuiRating-iconFilled': { color: '#C8A96E' },
                    }}
                  />

                  <Typography
                    variant="body2"
                    sx={{
                      color: '#3A3A3A',
                      lineHeight: 1.8,
                      fontSize: '0.9rem',
                      mb: 3.5,
                      fontStyle: 'italic',
                    }}
                  >
                    "{t.review}"
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar
                      src={t.avatar}
                      alt={t.name}
                      sx={{ width: 44, height: 44 }}
                    />
                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 500,
                          fontSize: '0.88rem',
                          color: '#0D3B2E',
                          fontFamily: '"DM Sans", sans-serif',
                        }}
                      >
                        {t.name}
                      </Typography>
                      <Typography sx={{ fontSize: '0.72rem', color: '#8A8A8A', letterSpacing: '0.05em' }}>
                        {t.role}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Page indicators */}
        <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 5 }}>
          {Array.from({ length: totalPages }).map((_, i) => (
            <Box
              key={i}
              onClick={() => setPage(i)}
              sx={{
                width: i === page ? 28 : 8,
                height: 3,
                background: i === page ? '#0D3B2E' : 'rgba(13,59,46,0.2)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
