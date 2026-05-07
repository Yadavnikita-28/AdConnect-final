import LockIcon from '@mui/icons-material/Lock'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import { Box, Card, Chip, IconButton, MenuItem, TextField, Typography } from '@mui/material'

import { useCurrencySettingsSectionStyles } from './CurrencySettingsSection.styles.ts'
import SettingsToggleRow from './SettingsToggleRow.tsx'

export type CurrencySettings = {
  shareOemption: boolean
}

type CurrencySettingsSectionProps = {
  settings: CurrencySettings
  onToggle: (key: keyof CurrencySettings) => void
}

export default function CurrencySettingsSection({ settings, onToggle }: CurrencySettingsSectionProps) {
  const classes = useCurrencySettingsSectionStyles()

  const cardStyle = {
    background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.85) 0%, rgba(15, 23, 42, 0.95) 100%)',
    border: '1px solid rgba(148, 163, 184, 0.15)',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
    borderRadius: 3,
    overflow: 'hidden',
    transition: 'all 0.3s ease',
    '&:hover': {
      boxShadow: '0 12px 48px rgba(59, 130, 246, 0.15)',
      border: '1px solid rgba(148, 163, 184, 0.25)',
    },
  }

  return (
    <Card sx={cardStyle}>
      <Box className={classes.row}>
        <Box className={classes.labelWithIcon}>
          <Typography className={classes.label}>Currency</Typography>
          <IconButton size="small" sx={{ color: 'rgba(255,255,255,0.5)', padding: 0 }}>
            <InfoOutlinedIcon fontSize="small" />
          </IconButton>
        </Box>
        <Chip
          label="Premium"
          icon={<LockIcon sx={{ fontSize: 14 }} />}
          sx={{
            bgcolor: 'rgba(139, 92, 246, 0.15)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            color: '#c4b5fd',
            fontSize: '0.75rem',
            height: 24,
            '& .MuiChip-icon': {
              color: '#c4b5fd',
            },
          }}
        />
      </Box>

      <Box className={classes.row}>
        <Typography className={classes.label}>Default Currency</Typography>
        <TextField
          select
          value="INR"
          size="small"
          sx={{
            minWidth: 140,
            '& .MuiOutlinedInput-root': {
              bgcolor: 'rgba(0,0,0,0.3)',
              color: '#fff',
              fontSize: '0.85rem',
              borderRadius: 2,
              '& fieldset': {
                borderColor: 'rgba(255,255,255,0.15)',
              },
              '&:hover fieldset': {
                borderColor: 'rgba(255,255,255,0.25)',
              },
              '&.Mui-focused fieldset': {
                borderColor: 'rgba(59, 130, 246, 0.5)',
              },
            },
            '& .MuiSelect-icon': {
              color: 'rgba(255,255,255,0.7)',
            },
          }}
        >
          <MenuItem value="INR">₹ INR (Rupees)</MenuItem>
          <MenuItem value="USD">$ USD (Dollar)</MenuItem>
          <MenuItem value="EUR">€ EUR (Euro)</MenuItem>
          <MenuItem value="GBP">£ GBP (Pound)</MenuItem>
        </TextField>
      </Box>

      <SettingsToggleRow
        label="Auto-Convert Prices"
        checked={settings.shareOemption}
        onChange={() => onToggle('shareOemption')}
        showInfoIcon
        showExpandIcon={false}
      />
    </Card>
  )
}
