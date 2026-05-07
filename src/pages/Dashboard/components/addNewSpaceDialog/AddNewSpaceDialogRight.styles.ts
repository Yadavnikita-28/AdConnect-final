import { makeStyles } from '@mui/styles'
import type { Theme } from '@mui/material/styles'

export const useAddNewSpaceDialogRightStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: 24,
  },
  sectionTitle: {
    fontWeight: 900,
    fontSize: 16,
    marginBottom: 16,
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.92)' : '#0f172a',
  },
  label: {
    fontWeight: 800,
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.72)' : '#334155',
    fontSize: 13,
    marginBottom: 6,
  },
  labelSpacer: {
    marginTop: 18,
  },
  inputBase: {
    height: 44,
    borderRadius: 8,
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.18)' : '#ffffff',
    color: theme.palette.mode === 'dark' ? '#fff' : '#0f172a',
    '& input': {
      color: theme.palette.mode === 'dark' ? '#fff' : '#0f172a',
      fontSize: 14,
    },
    '& input::placeholder': {
      color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.45)' : '#94a3b8',
      opacity: 1,
    },
    '& .MuiSelect-select': {
      color: theme.palette.mode === 'dark' ? '#fff' : '#0f172a',
      fontSize: 14,
    },
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.12)' : '#cbd5e1',
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.20)' : '#94a3b8',
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.palette.mode === 'dark' ? 'rgba(59, 130, 246, 0.65)' : '#3b82f6',
      borderWidth: 2,
    },
  },
  mapWrapper: {
    marginTop: 16,
    borderRadius: 24,
    border: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.12)' : '1px solid #e2e8f0',
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.16)' : '#f8fafc',
    overflow: 'hidden',
  },
  mapVisual: {
    height: 140,
    position: 'relative',
    background:
      theme.palette.mode === 'dark'
        ? 'radial-gradient(700px 240px at 30% 0%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 55%, rgba(255,255,255,0.00) 100%), linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)'
        : 'radial-gradient(700px 240px at 30% 0%, rgba(59,130,246,0.10) 0%, rgba(59,130,246,0.02) 55%, rgba(59,130,246,0.00) 100%), linear-gradient(135deg, rgba(15, 23, 42, 0.03) 0%, rgba(15, 23, 42, 0.01) 100%)',
  },
  mapOverlay: {
    position: 'absolute',
    inset: 0,
    opacity: theme.palette.mode === 'dark' ? 0.35 : 0.22,
    background:
      theme.palette.mode === 'dark'
        ? 'linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.00) 35%, rgba(255,255,255,0.06) 70%, rgba(255,255,255,0.00) 100%)'
        : 'linear-gradient(90deg, rgba(15,23,42,0.06) 0%, rgba(15,23,42,0.00) 35%, rgba(15,23,42,0.06) 70%, rgba(15,23,42,0.00) 100%)',
  },
  mapMini: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 26,
    height: 22,
    borderRadius: 4,
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(148,163,184,0.35)',
    border: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.16)' : '1px solid #cbd5e1',
  },
  mapFooter: {
    padding: 12,
  },
  mapFooterHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  mapFooterTitle: {
    fontWeight: 900,
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.88)' : '#0f172a',
  },
  mapFooterSubtitle: {
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#475569',
    fontSize: 12.5,
  },
}))
