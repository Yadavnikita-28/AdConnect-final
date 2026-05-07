import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Divider,
  IconButton,
  InputAdornment,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined'
import PlaceIcon from '@mui/icons-material/Place'
import EventOutlinedIcon from '@mui/icons-material/EventOutlined'
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined'

import {
  ADD_SPACE_AD_TYPES,
  ADD_SPACE_BUDGETS,
  ADD_SPACE_LOCATIONS,
  ADD_SPACE_VISIBILITY,
} from '../../../mock/pages/dashboardAddSpace'
import type { NewSpaceDraft } from './types'

export function AddSpaceDialog({
  open,
  onClose,
  onAdd,
  draft,
  onDraftChange,
}: {
  open: boolean
  onClose: () => void
  onAdd: () => void
  draft: NewSpaceDraft
  onDraftChange: (patch: Partial<NewSpaceDraft>) => void
}) {
  const locationLabel = ADD_SPACE_LOCATIONS.find((l) => l.value === draft.location)?.label || 'Select Location'

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(40, 40, 40, 0.78) 0%, rgba(18, 18, 18, 0.92) 100%)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 30px 120px rgba(0,0,0,0.75)',
          backdropFilter: 'blur(24px)',
        },
      }}
      BackdropProps={{
        sx: {
          backgroundColor: 'rgba(0,0,0,0.60)',
          backdropFilter: 'blur(4px)',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2 }}>
        <Typography sx={{ fontWeight: 900, fontSize: 22, color: '#fff' }}>Add New Space</Typography>
        <IconButton
          onClick={onClose}
          sx={{
            color: 'rgba(255,255,255,0.75)',
            borderRadius: 2,
            border: '1px solid rgba(255,255,255,0.10)',
            bgcolor: 'rgba(0,0,0,0.12)',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.18)' },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.10)' }} />

      <DialogContent sx={{ p: 0 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.2fr 0.8fr' }, gap: 0 }}>
          <Box sx={{ p: 3, borderRight: { xs: 'none', md: '1px solid rgba(255,255,255,0.08)' } }}>
            <Typography sx={{ fontWeight: 800, color: 'rgba(255,255,255,0.78)', fontSize: 13, mb: 0.75 }}>
              Title
            </Typography>
            <TextField
              fullWidth
              value={draft.title}
              onChange={(e) => onDraftChange({ title: e.target.value })}
              placeholder="Enter title for your ad space..."
              InputProps={{
                sx: {
                  height: 44,
                  borderRadius: 2,
                  bgcolor: 'rgba(0,0,0,0.18)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                },
              }}
            />

            <Typography sx={{ fontWeight: 800, color: 'rgba(255,255,255,0.78)', fontSize: 13, mt: 2.25, mb: 0.75 }}>
              Ad Type
            </Typography>
            <TextField
              select
              fullWidth
              value={draft.adType}
              onChange={(e) => onDraftChange({ adType: e.target.value })}
              InputProps={{
                sx: {
                  height: 44,
                  borderRadius: 2,
                  bgcolor: 'rgba(0,0,0,0.18)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                  '& .MuiSvgIcon-root': { color: 'rgba(255,255,255,0.55)' },
                },
              }}
            >
              {ADD_SPACE_AD_TYPES.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>

            <Typography sx={{ fontWeight: 800, color: 'rgba(255,255,255,0.78)', fontSize: 13, mt: 2.25, mb: 0.75 }}>
              Upload Images
            </Typography>
            <Box
              sx={{
                borderRadius: 2.5,
                border: '1px dashed rgba(255,255,255,0.18)',
                bgcolor: 'rgba(0,0,0,0.16)',
                p: 2.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                minHeight: 140,
              }}
            >
              <Box>
                <CloudUploadOutlinedIcon sx={{ fontSize: 34, color: 'rgba(255,255,255,0.55)', mb: 0.75 }} />
                <Typography sx={{ fontWeight: 800, color: 'rgba(255,255,255,0.78)' }}>
                  Click or drag files here to upload
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontSize: 12, mt: 0.5 }}>
                  JPEG, PNG, max size: 10MB per image
                </Typography>
                <Button
                  variant="outlined"
                  component="label"
                  sx={{
                    mt: 1.5,
                    textTransform: 'none',
                    fontWeight: 800,
                    borderRadius: 2,
                    borderColor: 'rgba(255,255,255,0.16)',
                    color: 'rgba(255,255,255,0.85)',
                    bgcolor: 'rgba(0,0,0,0.14)',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.26)' },
                  }}
                >
                  Select Files
                  <input hidden multiple type="file" accept="image/*" />
                </Button>
              </Box>
            </Box>

            <Box sx={{ mt: 2, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5 }}>
              <TextField
                select
                fullWidth
                value={draft.location}
                onChange={(e) => onDraftChange({ location: e.target.value })}
                placeholder="Select Location"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PlaceIcon sx={{ color: 'rgba(255,255,255,0.55)' }} />
                    </InputAdornment>
                  ),
                  sx: {
                    height: 44,
                    borderRadius: 2,
                    bgcolor: 'rgba(0,0,0,0.18)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                    '& .MuiSvgIcon-root': { color: 'rgba(255,255,255,0.55)' },
                  },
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
                value={draft.dimensions}
                onChange={(e) => onDraftChange({ dimensions: e.target.value })}
                placeholder="e.g. 14x48 ft"
                InputProps={{
                  sx: {
                    height: 44,
                    borderRadius: 2,
                    bgcolor: 'rgba(0,0,0,0.18)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                  },
                }}
              />
            </Box>

            <Box sx={{ mt: 1.5, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5 }}>
              <TextField
                select
                fullWidth
                value={draft.visibility}
                onChange={(e) => onDraftChange({ visibility: e.target.value })}
                placeholder="Visibility (Optional)"
                InputProps={{
                  sx: {
                    height: 44,
                    borderRadius: 2,
                    bgcolor: 'rgba(0,0,0,0.18)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                    '& .MuiSvgIcon-root': { color: 'rgba(255,255,255,0.55)' },
                  },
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
                value={draft.dailyTraffic}
                onChange={(e) => onDraftChange({ dailyTraffic: e.target.value })}
                placeholder="Daily Traffic (Optional)"
                InputProps={{
                  sx: {
                    height: 44,
                    borderRadius: 2,
                    bgcolor: 'rgba(0,0,0,0.18)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                  },
                }}
              />
            </Box>

            <Typography sx={{ fontWeight: 800, color: 'rgba(255,255,255,0.78)', fontSize: 13, mt: 2.25, mb: 0.75 }}>
              Total Slots Available
            </Typography>
            <TextField
              fullWidth
              value={draft.slots}
              onChange={(e) => onDraftChange({ slots: e.target.value })}
              placeholder="Enter number..."
              InputProps={{
                sx: {
                  height: 44,
                  borderRadius: 2,
                  bgcolor: 'rgba(0,0,0,0.18)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                },
              }}
            />

            <Box
              sx={{
                mt: 1.5,
                borderRadius: 2.5,
                border: '1px solid rgba(255,255,255,0.12)',
                bgcolor: 'rgba(0,0,0,0.14)',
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
                  color: 'rgba(255,255,255,0.55)',
                  fontSize: 12,
                  borderBottom: '1px solid rgba(255,255,255,0.10)',
                }}
              >
                <Typography sx={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', fontWeight: 700 }}>B</Typography>
                <Typography sx={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', fontWeight: 700 }}>I</Typography>
                <Typography sx={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', fontWeight: 700 }}>U</Typography>
                <Box sx={{ flex: 1 }} />
                <Typography sx={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>⋯</Typography>
              </Box>
              <TextField
                fullWidth
                multiline
                minRows={3}
                value={draft.description}
                onChange={(e) => onDraftChange({ description: e.target.value })}
                placeholder="Write description for your ad space..."
                InputProps={{
                  sx: {
                    borderRadius: 0,
                    bgcolor: 'transparent',
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                  },
                }}
              />
            </Box>
          </Box>

          <Box sx={{ p: 3 }}>
            <Typography sx={{ fontWeight: 900, fontSize: 16, mb: 2, color: 'rgba(255,255,255,0.92)' }}>
              Set Pricing & Budget
            </Typography>

            <Typography sx={{ fontWeight: 800, color: 'rgba(255,255,255,0.72)', fontSize: 13, mb: 0.75 }}>
              Price (Weekly)
            </Typography>
            <TextField
              fullWidth
              value={draft.priceWeekly}
              onChange={(e) => onDraftChange({ priceWeekly: e.target.value })}
              placeholder="Enter price..."
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Typography sx={{ color: 'rgba(255,255,255,0.75)', fontWeight: 900 }}>₹</Typography>
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontWeight: 800 }}>/ week</Typography>
                  </InputAdornment>
                ),
                sx: {
                  height: 44,
                  borderRadius: 2,
                  bgcolor: 'rgba(0,0,0,0.18)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                },
              }}
            />

            <Typography sx={{ fontWeight: 800, color: 'rgba(255,255,255,0.72)', fontSize: 13, mt: 2.25, mb: 0.75 }}>
              Budget (Optional)
            </Typography>
            <TextField
              select
              fullWidth
              value={draft.budget}
              onChange={(e) => onDraftChange({ budget: e.target.value })}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AccountBalanceWalletOutlinedIcon sx={{ color: 'rgba(255,255,255,0.55)' }} />
                  </InputAdornment>
                ),
                sx: {
                  height: 44,
                  borderRadius: 2,
                  bgcolor: 'rgba(0,0,0,0.18)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                  '& .MuiSvgIcon-root': { color: 'rgba(255,255,255,0.55)' },
                },
              }}
            >
              <MenuItem value="">Select Budget</MenuItem>
              {ADD_SPACE_BUDGETS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>

            <Typography sx={{ fontWeight: 800, color: 'rgba(255,255,255,0.72)', fontSize: 13, mt: 2.25, mb: 0.75 }}>
              Start Date
            </Typography>
            <TextField
              fullWidth
              value={draft.startDate}
              onChange={(e) => onDraftChange({ startDate: e.target.value })}
              placeholder="Select Date"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EventOutlinedIcon sx={{ color: 'rgba(255,255,255,0.55)' }} />
                  </InputAdornment>
                ),
                sx: {
                  height: 44,
                  borderRadius: 2,
                  bgcolor: 'rgba(0,0,0,0.18)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                },
              }}
            />

            <Typography sx={{ fontWeight: 900, fontSize: 16, mt: 3, mb: 1.5, color: 'rgba(255,255,255,0.92)' }}>
              Total Slots Available
            </Typography>
            <TextField
              fullWidth
              value={draft.slots}
              onChange={(e) => onDraftChange({ slots: e.target.value })}
              placeholder="Enter number..."
              InputProps={{
                sx: {
                  height: 44,
                  borderRadius: 2,
                  bgcolor: 'rgba(0,0,0,0.18)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                },
              }}
            />

            <Box
              sx={{
                mt: 2,
                borderRadius: 3,
                border: '1px solid rgba(255,255,255,0.12)',
                bgcolor: 'rgba(0,0,0,0.16)',
                overflow: 'hidden',
              }}
            >
              <Box
                sx={{
                  height: 140,
                  position: 'relative',
                  background:
                    'radial-gradient(700px 240px at 30% 0%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 55%, rgba(255,255,255,0.00) 100%), linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.35,
                    background:
                      'linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.00) 35%, rgba(255,255,255,0.06) 70%, rgba(255,255,255,0.00) 100%)',
                  }}
                />
                <PlaceIcon
                  sx={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    color: 'rgba(255,255,255,0.65)',
                    fontSize: 34,
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    right: 10,
                    bottom: 10,
                    width: 26,
                    height: 22,
                    borderRadius: 1,
                    bgcolor: 'rgba(255,255,255,0.12)',
                    border: '1px solid rgba(255,255,255,0.16)',
                  }}
                />
              </Box>
              <Box sx={{ p: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                  <PlaceIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.60)' }} />
                  <Typography sx={{ fontWeight: 900, color: 'rgba(255,255,255,0.88)' }}>{locationLabel}</Typography>
                </Box>
                <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontSize: 12.5 }}>Vibgyor Road | East Arcop City</Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.10)' }} />
      <DialogActions sx={{ px: 3, py: 2, bgcolor: 'rgba(0,0,0,0.10)' }}>
        <Box sx={{ flex: 1 }} />
        <Button
          variant="outlined"
          onClick={onClose}
          sx={{
            textTransform: 'none',
            fontWeight: 900,
            borderRadius: 2,
            borderColor: 'rgba(255,255,255,0.16)',
            color: 'rgba(255,255,255,0.85)',
            bgcolor: 'rgba(0,0,0,0.14)',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.26)' },
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={onAdd}
          sx={{
            textTransform: 'none',
            fontWeight: 900,
            borderRadius: 2,
            px: 2.5,
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.60) 0%, rgba(37, 99, 235, 0.28) 100%)',
            border: '1px solid rgba(59, 130, 246, 0.55)',
            color: '#dbeafe',
            '&:hover': {
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.70) 0%, rgba(37, 99, 235, 0.34) 100%)',
              border: '1px solid rgba(59, 130, 246, 0.70)',
            },
          }}
        >
          Add Space
        </Button>
      </DialogActions>
    </Dialog>
  )
}
