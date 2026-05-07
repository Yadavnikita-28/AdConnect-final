import {
  Box,
  InputAdornment,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material'
import PlaceIcon from '@mui/icons-material/Place'
import EventOutlinedIcon from '@mui/icons-material/EventOutlined'
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined'

import { ADD_SPACE_BUDGETS } from '../../../../mock/pages/dashboardAddSpace'
import { useThemeMode } from '../../../../theme/ThemeModeContext'
import { useAddNewSpaceDialogRightStyles } from './AddNewSpaceDialogRight.styles'

export type AddNewSpaceDialogRightProps = {
  priceWeekly: string
  onPriceWeeklyChange: (value: string) => void
  budget: string
  onBudgetChange: (value: string) => void
  startDate: string
  onStartDateChange: (value: string) => void
  slots: string
  onSlotsChange: (value: string) => void
  selectedLocationLabel: string
}

export default function AddNewSpaceDialogRight({
  priceWeekly,
  onPriceWeeklyChange,
  budget,
  onBudgetChange,
  startDate,
  onStartDateChange,
  slots,
  onSlotsChange,
  selectedLocationLabel,
}: AddNewSpaceDialogRightProps) {
  const classes = useAddNewSpaceDialogRightStyles()
  const { mode } = useThemeMode()
  return (
    <Box className={classes.root}>
      <Typography className={classes.sectionTitle}>
        Set Pricing & Budget
      </Typography>

      <Typography className={classes.label}>
        Price (Weekly)
      </Typography>
      <TextField
        fullWidth
        value={priceWeekly}
        onChange={(e) => onPriceWeeklyChange(e.target.value)}
        placeholder="Enter price..."
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Typography sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.75)' : '#334155', fontWeight: 900 }}>
                ₹
              </Typography>
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <Typography sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b', fontWeight: 800 }}>
                / week
              </Typography>
            </InputAdornment>
          ),
          className: classes.inputBase,
        }}
      />

      <Typography className={`${classes.label} ${classes.labelSpacer}`}>
        Budget (Optional)
      </Typography>
      <TextField
        select
        fullWidth
        value={budget}
        onChange={(e) => onBudgetChange(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <AccountBalanceWalletOutlinedIcon sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b' }} />
            </InputAdornment>
          ),
          className: classes.inputBase,
        }}
      >
        <MenuItem value="">Select Budget</MenuItem>
        {ADD_SPACE_BUDGETS.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </TextField>

      <Typography className={`${classes.label} ${classes.labelSpacer}`}>
        Start Date
      </Typography>
      <TextField
        fullWidth
        value={startDate}
        onChange={(e) => onStartDateChange(e.target.value)}
        placeholder="Select Date"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <EventOutlinedIcon sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b' }} />
            </InputAdornment>
          ),
          className: classes.inputBase,
        }}
      />

      <Typography className={`${classes.sectionTitle} ${classes.labelSpacer}`}>
        Total Slots Available
      </Typography>
      <TextField
        fullWidth
        value={slots}
        onChange={(e) => onSlotsChange(e.target.value)}
        placeholder="Enter number..."
        InputProps={{
          className: classes.inputBase,
        }}
      />

      <Box className={classes.mapWrapper}>
        <Box className={classes.mapVisual}>
          <Box className={classes.mapOverlay} />
          <PlaceIcon
            sx={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              color: mode === 'dark' ? 'rgba(255,255,255,0.65)' : '#64748b',
              fontSize: 34,
            }}
          />
          <Box className={classes.mapMini} />
        </Box>
        <Box className={classes.mapFooter}>
          <Box className={classes.mapFooterHeader}>
            <PlaceIcon sx={{ fontSize: 16, color: mode === 'dark' ? 'rgba(255,255,255,0.60)' : '#64748b' }} />
            <Typography className={classes.mapFooterTitle}>
              {selectedLocationLabel}
            </Typography>
          </Box>
          <Typography className={classes.mapFooterSubtitle}>
            Vibgyor Road | East Arcop City
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}
