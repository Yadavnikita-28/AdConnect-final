import { makeStyles } from '@mui/styles'
import type { Theme } from '@mui/material/styles'

export const useAdSpacesStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    minHeight: '100vh',
    background:
      theme.palette.mode === 'dark'
        ? 'radial-gradient(ellipse at top, #1a1a1a 0%, #0a0a0a 40%, #000000 100%)'
        : '#f1f5f9',
    position: 'relative',
  },
  contentWrapper: {
    flex: 1,
    marginLeft: 240,
    minHeight: '100vh',
    color: theme.palette.text.primary,
    paddingTop: 32,
    paddingBottom: 32,
    position: 'relative',
    zIndex: 1,
  },
  container: {
    maxWidth: '1280px',
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontWeight: 800,
    marginBottom: 4,
    background:
      theme.palette.mode === 'dark'
        ? 'linear-gradient(135deg, #ffffff 0%, #9ca3af 100%)'
        : 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '-0.5px',
  },
  headerSubtitle: {
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.5)' : '#64748b',
    fontSize: '0.95rem',
  },
  filtersBar: {
    display: 'flex',
    gap: 12,
    marginBottom: 24,
    flexWrap: 'wrap',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 16,
    paddingTop: 12,
    paddingBottom: 12,
    background:
      theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.22)' : '#ffffff',
    backdropFilter: theme.palette.mode === 'dark' ? 'blur(22px)' : 'none',
    borderRadius: 12,
    border:
      theme.palette.mode === 'dark'
        ? '1px solid rgba(255, 255, 255, 0.10)'
        : '1px solid #e2e8f0',
    boxShadow:
      theme.palette.mode === 'dark'
        ? '0 12px 46px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255,255,255,0.05)'
        : '0 2px 8px rgba(0, 0, 0, 0.1)',
  },
  textField: {
    flex: '1 1 260px',
    minWidth: 180,
    '& .MuiOutlinedInput-root': {
      height: 42,
      borderRadius: 8,
      background:
        theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : '#f8fafc',
      border:
        theme.palette.mode === 'dark'
          ? '1px solid rgba(255,255,255,0.12)'
          : '1px solid #e2e8f0',
      backdropFilter: theme.palette.mode === 'dark' ? 'blur(10px)' : 'none',
      '& .MuiOutlinedInput-notchedOutline': {
        border: 'none',
      },
      '&:hover': {
        border:
          theme.palette.mode === 'dark'
            ? '1px solid rgba(255,255,255,0.18)'
            : '1px solid #cbd5e1',
      },
      '&.Mui-focused': {
        border:
          theme.palette.mode === 'dark'
            ? '1px solid rgba(255,255,255,0.22)'
            : '1px solid #3b82f6',
      },
    },
    '& .MuiInputBase-input': {
      color: theme.palette.mode === 'dark' ? '#fff' : '#1e293b',
      fontSize: 14,
      fontWeight: 600,
    },
    '& .MuiSvgIcon-root': {
      color:
        theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.65)' : '#64748b',
    },
  },
  selectField: {
    flex: '0 1 200px',
    minWidth: 180,
  },
  searchButton: {
    height: 42,
    paddingLeft: 32,
    paddingRight: 32,
    borderRadius: 8,
    fontWeight: 800,
    textTransform: 'none',
    background:
      'linear-gradient(135deg, rgba(37, 99, 235, 0.95) 0%, rgba(30, 58, 138, 0.9) 100%)',
    border: '1px solid rgba(59, 130, 246, 0.35)',
    boxShadow: '0 10px 28px rgba(0,0,0,0.5)',
    '&:hover': {
      background:
        'linear-gradient(135deg, rgba(37, 99, 235, 1) 0%, rgba(30, 58, 138, 0.98) 100%)',
      border: '1px solid rgba(59, 130, 246, 0.55)',
    },
  },
  cardsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 18,
    marginBottom: 32,
  },
  paginationWrapper: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: 32,
  },
  pagination: {
    '& .MuiPaginationItem-root': {
      color: theme.palette.mode === 'dark' ? '#fff' : '#475569',
      borderColor:
        theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.2)' : '#cbd5e1',
    },
    '& .Mui-selected': {
      backgroundColor: 'rgba(37, 99, 235, 0.85) !important',
      color: '#fff',
    },
  },
}))
