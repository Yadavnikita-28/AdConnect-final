import {
  Box,
  Button,
  InputAdornment,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material'
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined'
import PlaceIcon from '@mui/icons-material/Place'

import {
  ADD_SPACE_AD_TYPES,
  ADD_SPACE_LOCATIONS,
  ADD_SPACE_VISIBILITY,
} from '../../../../mock/pages/dashboardAddSpace'
import { useThemeMode } from '../../../../theme/ThemeModeContext'
import { useAddNewSpaceDialogLeftStyles } from './AddNewSpaceDialogLeft.styles.ts'

export type AddNewSpaceDialogLeftProps = {
  title: string
  onTitleChange: (value: string) => void
  adType: string
  onAdTypeChange: (value: string) => void
  location: string
  onLocationChange: (value: string) => void
  dimensions: string
  onDimensionsChange: (value: string) => void
  visibility: string
  onVisibilityChange: (value: string) => void
  dailyTraffic: string
  onDailyTrafficChange: (value: string) => void
  slots: string
  onSlotsChange: (value: string) => void
  description: string
  onDescriptionChange: (value: string) => void
}

export default function AddNewSpaceDialogLeft({
  title,
  onTitleChange,
  adType,
  onAdTypeChange,
  location,
  onLocationChange,
  dimensions,
  onDimensionsChange,
  visibility,
  onVisibilityChange,
  dailyTraffic,
  onDailyTrafficChange,
  slots,
  onSlotsChange,
  description,
  onDescriptionChange,
}: AddNewSpaceDialogLeftProps) {
  const classes = useAddNewSpaceDialogLeftStyles()
  const { mode } = useThemeMode()

  return (
    <Box className={classes.root}>
      <Typography className={classes.label}>Title</Typography>
      <TextField
        fullWidth
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
        placeholder="Enter title for your ad space..."
        InputProps={{
          className: classes.textFieldInput,
        }}
      />

      <Typography className={`${classes.label} ${classes.labelSpacer}`}>Ad Type</Typography>
      <TextField
        select
        fullWidth
        value={adType}
        onChange={(e) => onAdTypeChange(e.target.value)}
        InputProps={{
          className: classes.selectInput,
        }}
      >
        {ADD_SPACE_AD_TYPES.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </TextField>

      <Typography className={`${classes.label} ${classes.labelSpacer}`}>Upload Images</Typography>
      <Box className={classes.uploadBox}>
        <Box>
          <CloudUploadOutlinedIcon
            sx={{
              fontSize: 34,
              color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b',
              mb: 0.75,
            }}
          />
          <Typography className={classes.uploadTitle}>Click or drag files here to upload</Typography>
          <Typography className={classes.uploadSubtitle}>JPEG, PNG, max size: 10MB per image</Typography>
          <Button variant="outlined" component="label" className={classes.uploadButton}>
            Select Files
            <input hidden multiple type="file" accept="image/*" />
          </Button>
        </Box>
      </Box>

      <Box className={classes.gridTwoColumns}>
        <TextField
          select
          fullWidth
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          placeholder="Select Location"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PlaceIcon sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b' }} />
              </InputAdornment>
            ),
            className: classes.selectInput,
          }}
        >
          {ADD_SPACE_LOCATIONS.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          fullWidth
          value={dimensions}
          onChange={(e) => onDimensionsChange(e.target.value)}
          placeholder="e.g. 14x48 ft"
          InputProps={{
            className: classes.textFieldInput,
          }}
        />
      </Box>

      <Box className={classes.gridTwoColumns}>
        <TextField
          select
          fullWidth
          value={visibility}
          onChange={(e) => onVisibilityChange(e.target.value)}
          placeholder="Visibility (Optional)"
          InputProps={{
            className: classes.selectInput,
          }}
        >
          <MenuItem value="">Visibility (Optional)</MenuItem>
          {ADD_SPACE_VISIBILITY.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          fullWidth
          value={dailyTraffic}
          onChange={(e) => onDailyTrafficChange(e.target.value)}
          placeholder="Daily Traffic (Optional)"
          InputProps={{
            className: classes.textFieldInput,
          }}
        />
      </Box>

      <Typography className={`${classes.label} ${classes.labelSpacer}`}>Total Slots Available</Typography>
      <TextField
        fullWidth
        value={slots}
        onChange={(e) => onSlotsChange(e.target.value)}
        placeholder="Enter number..."
        InputProps={{
          className: classes.textFieldInput,
        }}
      />

      <Box
        sx={{
          mt: 1.5,
          borderRadius: 2.5,
          border: mode === 'dark' ? '1px solid rgba(255,255,255,0.12)' : '1px solid #e2e8f0',
          bgcolor: mode === 'dark' ? 'rgba(0,0,0,0.14)' : '#ffffff',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            px: 1.5,
            py: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b',
            fontSize: 12,
            borderBottom: mode === 'dark' ? '1px solid rgba(255,255,255,0.10)' : '1px solid #e2e8f0',
          }}
        >
          <Typography sx={{ fontSize: 12, color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b', fontWeight: 700 }}>
            B
          </Typography>
          <Typography sx={{ fontSize: 12, color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b', fontWeight: 700 }}>
            I
          </Typography>
          <Typography sx={{ fontSize: 12, color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b', fontWeight: 700 }}>
            U
          </Typography>
          <Box sx={{ flex: 1 }} />
          <Typography sx={{ fontSize: 12, color: mode === 'dark' ? 'rgba(255,255,255,0.45)' : '#94a3b8' }}>⋯</Typography>
        </Box>
        <TextField
          fullWidth
          multiline
          minRows={3}
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          placeholder="Write description for your ad space..."
          InputProps={{
            sx: {
              borderRadius: 0,
              bgcolor: 'transparent',
              color: mode === 'dark' ? '#fff' : '#0f172a',
              '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
            },
          }}
        />
      </Box>
    </Box>
  )
}
