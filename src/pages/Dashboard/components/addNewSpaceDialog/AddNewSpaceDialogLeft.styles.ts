import { makeStyles } from '@mui/styles'
import type { Theme } from '@mui/material/styles'

export const useAddNewSpaceDialogLeftStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: 24,
    borderRight: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.08)' : '1px solid #e2e8f0',
  },
  label: {
    fontWeight: 800,
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.78)' : '#334155',
    fontSize: 13,
    marginBottom: 6,
  },
  labelSpacer: {
    marginTop: 18,
  },
  textFieldInput: {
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
  selectInput: {
    height: 44,
    borderRadius: 8,
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.18)' : '#ffffff',
    color: theme.palette.mode === 'dark' ? '#fff' : '#0f172a',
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
  uploadBox: {
    borderRadius: 20,
    border: theme.palette.mode === 'dark' ? '1px dashed rgba(255,255,255,0.18)' : '1px dashed #cbd5e1',
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.16)' : '#f8fafc',
    padding: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    minHeight: 140,
  },
  uploadTitle: {
    fontWeight: 800,
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.78)' : '#0f172a',
  },
  uploadSubtitle: {
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#475569',
    fontSize: 12,
    marginTop: 4,
  },
  uploadButton: {
    marginTop: 12,
    textTransform: 'none',
    fontWeight: 800,
    borderRadius: 8,
    borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.16)' : '#94a3b8',
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.85)' : '#1e293b',
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.14)' : '#ffffff',
    '&:hover': {
      backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.22)' : '#f1f5f9',
      borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.22)' : '#64748b',
    },
  },
  gridTwoColumns: {
    marginTop: 16,
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 12,
  },
}))
