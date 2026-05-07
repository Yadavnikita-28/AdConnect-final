import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import { Box, IconButton, Switch, Typography } from '@mui/material'

type SettingsToggleRowProps = {
  label: string
  checked: boolean
  onChange: () => void
  showInfoIcon?: boolean
  showExpandIcon?: boolean
}

export default function SettingsToggleRow({
  label,
  checked,
  onChange,
  showInfoIcon,
  showExpandIcon = true,
}: SettingsToggleRowProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        px: 3,
        py: 2.5,
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        '&:last-of-type': {
          borderBottom: 'none',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: showInfoIcon ? 1 : 0 }}>
        <Typography sx={{ fontSize: '0.95rem', fontWeight: 500 }}>{label}</Typography>
        {showInfoIcon && (
          <IconButton size="small" sx={{ color: 'rgba(255,255,255,0.5)', p: 0 }}>
            <InfoOutlinedIcon fontSize="small" />
          </IconButton>
        )}
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Switch
          checked={checked}
          onChange={onChange}
          sx={{
            '& .MuiSwitch-switchBase.Mui-checked': {
              color: '#60a5fa',
              '& + .MuiSwitch-track': {
                bgcolor: '#3b82f6',
                opacity: 1,
              },
            },
            '& .MuiSwitch-track': {
              bgcolor: 'rgba(255,255,255,0.3)',
            },
          }}
        />
        {showExpandIcon && (
          <IconButton size="small" sx={{ color: 'rgba(255,255,255,0.5)' }}>
            <ExpandMoreIcon fontSize="small" />
          </IconButton>
        )}
      </Box>
    </Box>
  )
}
