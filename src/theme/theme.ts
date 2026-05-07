import { createTheme, type PaletteMode } from '@mui/material/styles'

declare module '@mui/material/styles' {
  interface Palette {
    accent: {
      orange: string
      blue: string
    }
  }
  interface PaletteOptions {
    accent?: {
      orange: string
      blue: string
    }
  }
}

export const createAppTheme = (mode: PaletteMode = 'dark') =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: '#0056b3',
        dark: '#004494',
        light: '#207cca',
      },
      secondary: {
        main: '#ff9900',
        dark: '#d48806',
        light: '#ffa726',
      },
      background: {
        default: mode === 'dark' ? '#000000' : '#f3f4f6',
        paper: mode === 'dark' ? 'rgba(10, 10, 10, 0.9)' : '#ffffff',
      },
      text: {
        primary: mode === 'dark' ? '#ffffff' : '#0f172a',
        secondary:
          mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(15, 23, 42, 0.7)',
      },
      accent: {
        orange: '#ff9900',
        blue: '#0056b3',
      },
    },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontSize: '2rem',
      fontWeight: 800,
      '@media (min-width:600px)': {
        fontSize: '2.5rem',
      },
    },
    h2: {
      fontSize: '1.5rem',
      fontWeight: 700,
    },
    h3: {
      fontSize: '1.25rem',
      fontWeight: 700,
    },
  },
    shape: {
      borderRadius: 8,
    },
    components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 700,
          borderRadius: 8,
        },
        contained: {
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
          '&:hover': {
            transform: 'translateY(-2px)',
            transition: 'all 0.2s',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor:
              mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(15, 23, 42, 0.03)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: mode === 'dark' ? 'rgba(10, 10, 10, 0.9)' : '#ffffff',
          border:
            mode === 'dark'
              ? '1px solid rgba(255,255,255,0.1)'
              : '1px solid rgba(15,23,42,0.06)',
        },
      },
    },
  },
})
