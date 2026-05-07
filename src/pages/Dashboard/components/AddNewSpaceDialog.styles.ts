import { makeStyles } from '@mui/styles'
import type { Theme } from '@mui/material/styles'

export const useAddNewSpaceDialogStyles = makeStyles((theme: Theme) => ({
  paper: {
    borderRadius: 32,
    overflow: 'hidden',
    background:
      theme.palette.mode === 'dark'
        ? 'linear-gradient(135deg, rgba(40, 40, 40, 0.78) 0%, rgba(18, 18, 18, 0.92) 100%)'
        : '#ffffff',
    border: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.12)' : '1px solid #e2e8f0',
    boxShadow:
      theme.palette.mode === 'dark' ? '0 30px 120px rgba(0,0,0,0.75)' : '0 24px 80px rgba(0,0,0,0.25)',
    backdropFilter: theme.palette.mode === 'dark' ? 'blur(24px)' : 'none',
  },
  backdrop: {
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.60)' : 'rgba(15, 23, 42, 0.35)',
    backdropFilter: 'blur(4px)',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingInline: 24,
    paddingBlock: 16,
  },
  headerTitle: {
    fontWeight: 900,
    fontSize: 22,
    color: theme.palette.mode === 'dark' ? '#fff' : '#0f172a',
  },
  headerCloseButton: {
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.75)' : '#64748b',
    borderRadius: 12,
    border: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.10)' : '1px solid #e2e8f0',
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.12)' : '#f8fafc',
    '&:hover': {
      backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.20)' : '#f1f5f9',
    },
  },
  divider: {
    borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.10)' : '#e2e8f0',
  },
  contentGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.8fr',
  },
  footer: {
    paddingInline: 24,
    paddingBlock: 16,
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.10)' : '#f8fafc',
  },
  footerSpacer: {
    flex: 1,
  },
  footerCancelButton: {
    textTransform: 'none',
    fontWeight: 900,
    borderRadius: 8,
    borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.16)' : '#cbd5e1',
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.85)' : '#334155',
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.14)' : '#ffffff',
    '&:hover': {
      backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.22)' : '#f1f5f9',
      borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.22)' : '#94a3b8',
    },
  },
  footerAddButton: {
    textTransform: 'none',
    fontWeight: 900,
    borderRadius: 8,
    paddingInline: 20,
    background:
      theme.palette.mode === 'dark'
        ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.60) 0%, rgba(37, 99, 235, 0.28) 100%)'
        : '#2563eb',
    border: theme.palette.mode === 'dark' ? '1px solid rgba(59, 130, 246, 0.55)' : '1px solid #2563eb',
    color: theme.palette.mode === 'dark' ? '#dbeafe' : '#ffffff',
    '&:hover': {
      background:
        theme.palette.mode === 'dark'
          ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.72) 0%, rgba(37, 99, 235, 0.40) 100%)'
          : '#1d4ed8',
      borderColor: theme.palette.mode === 'dark' ? 'rgba(59, 130, 246, 0.75)' : '#1d4ed8',
    },
  },
}))
