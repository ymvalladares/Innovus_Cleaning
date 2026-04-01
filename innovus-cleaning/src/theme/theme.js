// src/theme/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0D3B2E',       // Deep forest green
      light: '#1A5C47',
      dark: '#071F18',
      contrastText: '#F5F0E8',
    },
    secondary: {
      main: '#C8A96E',       // Warm gold accent
      light: '#D9C08F',
      dark: '#A8893E',
      contrastText: '#0D3B2E',
    },
    background: {
      default: '#F9F6F0',    // Warm cream
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A1A1A',
      secondary: '#5A5A5A',
    },
    divider: 'rgba(13,59,46,0.1)',
    grey: {
      50: '#F9F6F0',
      100: '#F0EBE1',
      200: '#E2D9CB',
    },
  },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 300,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 400,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 500,
    },
    h4: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 500,
    },
    h5: {
      fontFamily: '"DM Sans", sans-serif',
      fontWeight: 500,
      letterSpacing: '0.02em',
    },
    h6: {
      fontFamily: '"DM Sans", sans-serif',
      fontWeight: 500,
    },
    body1: {
      fontFamily: '"DM Sans", sans-serif',
      fontWeight: 300,
      lineHeight: 1.75,
    },
    body2: {
      fontFamily: '"DM Sans", sans-serif',
      fontWeight: 300,
      lineHeight: 1.65,
    },
    button: {
      fontFamily: '"DM Sans", sans-serif',
      fontWeight: 500,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      fontSize: '0.78rem',
    },
    overline: {
      fontFamily: '"DM Sans", sans-serif',
      fontWeight: 500,
      letterSpacing: '0.18em',
      fontSize: '0.7rem',
    },
  },
  shape: {
    borderRadius: 2,
  },
  shadows: [
    'none',
    '0 1px 4px rgba(13,59,46,0.06)',
    '0 2px 8px rgba(13,59,46,0.08)',
    '0 4px 16px rgba(13,59,46,0.10)',
    '0 6px 24px rgba(13,59,46,0.12)',
    '0 8px 32px rgba(13,59,46,0.14)',
    '0 12px 40px rgba(13,59,46,0.16)',
    '0 16px 48px rgba(13,59,46,0.18)',
    '0 20px 56px rgba(13,59,46,0.20)',
    '0 24px 64px rgba(13,59,46,0.22)',
    '0 28px 72px rgba(13,59,46,0.22)',
    '0 32px 80px rgba(13,59,46,0.24)',
    '0 36px 88px rgba(13,59,46,0.24)',
    '0 40px 96px rgba(13,59,46,0.26)',
    '0 44px 104px rgba(13,59,46,0.26)',
    '0 48px 112px rgba(13,59,46,0.28)',
    '0 52px 120px rgba(13,59,46,0.28)',
    '0 56px 128px rgba(13,59,46,0.30)',
    '0 60px 136px rgba(13,59,46,0.30)',
    '0 64px 144px rgba(13,59,46,0.32)',
    '0 68px 152px rgba(13,59,46,0.32)',
    '0 72px 160px rgba(13,59,46,0.34)',
    '0 76px 168px rgba(13,59,46,0.34)',
    '0 80px 176px rgba(13,59,46,0.36)',
    '0 84px 184px rgba(13,59,46,0.36)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          padding: '14px 36px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
        containedPrimary: {
          background: '#0D3B2E',
          color: '#F5F0E8',
          '&:hover': {
            background: '#071F18',
            transform: 'translateY(-1px)',
          },
          transition: 'all 0.25s ease',
        },
        outlinedPrimary: {
          borderColor: '#0D3B2E',
          borderWidth: '1.5px',
          '&:hover': {
            borderWidth: '1.5px',
            background: 'rgba(13,59,46,0.04)',
          },
        },
        outlinedSecondary: {
          borderColor: '#C8A96E',
          borderWidth: '1.5px',
          color: '#C8A96E',
          '&:hover': {
            borderWidth: '1.5px',
            background: 'rgba(200,169,110,0.06)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          boxShadow: '0 2px 8px rgba(13,59,46,0.08)',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 40px rgba(13,59,46,0.16)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 0,
            '& fieldset': {
              borderColor: 'rgba(13,59,46,0.2)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(13,59,46,0.5)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#0D3B2E',
              borderWidth: '1.5px',
            },
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#0D3B2E',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(13,59,46,0.1)',
        },
      },
    },
  },
});

export default theme;
