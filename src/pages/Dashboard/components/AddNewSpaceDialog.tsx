import { useMemo, useState } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, Divider, IconButton, Typography } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'

import { ADD_SPACE_LOCATIONS } from '../../../mock/pages/dashboardAddSpace'
import AddNewSpaceDialogLeft from './addNewSpaceDialog/AddNewSpaceDialogLeft'
import AddNewSpaceDialogRight from './addNewSpaceDialog/AddNewSpaceDialogRight'
import { useAddNewSpaceDialogStyles } from './AddNewSpaceDialog.styles'

export type AddNewSpaceDialogProps = {
  open: boolean
  onClose: () => void
}

export default function AddNewSpaceDialog({ open, onClose }: AddNewSpaceDialogProps) {
  const classes = useAddNewSpaceDialogStyles()
  const [newSpaceTitle, setNewSpaceTitle] = useState('')
  const [newSpaceAdType, setNewSpaceAdType] = useState('billboard')
  const [newSpaceLocation, setNewSpaceLocation] = useState('east-arcop')
  const [newSpaceDimensions, setNewSpaceDimensions] = useState('')
  const [newSpaceVisibility, setNewSpaceVisibility] = useState('')
  const [newSpaceDailyTraffic, setNewSpaceDailyTraffic] = useState('')
  const [newSpaceSlots, setNewSpaceSlots] = useState('')
  const [newSpaceDescription, setNewSpaceDescription] = useState('')
  const [newSpacePriceWeekly, setNewSpacePriceWeekly] = useState('')
  const [newSpaceBudget, setNewSpaceBudget] = useState('')
  const [newSpaceStartDate, setNewSpaceStartDate] = useState('')

  const selectedLocationLabel = useMemo(
    () => ADD_SPACE_LOCATIONS.find((l) => l.value === newSpaceLocation)?.label || 'Select Location',
    [newSpaceLocation],
  )

  const handleAddSpace = () => {
    // UI-only for now (no persistence)
    onClose()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{ classes: { root: classes.paper } }}
      BackdropProps={{ classes: { root: classes.backdrop } }}
    >
      <Box className={classes.header}>
        <Typography className={classes.headerTitle}>Add New Space</Typography>
        <IconButton onClick={onClose} className={classes.headerCloseButton}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>
      <Divider className={classes.divider} />

      <DialogContent sx={{ p: 0 }}>
        <Box className={classes.contentGrid}>
          <AddNewSpaceDialogLeft
            title={newSpaceTitle}
            onTitleChange={setNewSpaceTitle}
            adType={newSpaceAdType}
            onAdTypeChange={setNewSpaceAdType}
            location={newSpaceLocation}
            onLocationChange={setNewSpaceLocation}
            dimensions={newSpaceDimensions}
            onDimensionsChange={setNewSpaceDimensions}
            visibility={newSpaceVisibility}
            onVisibilityChange={setNewSpaceVisibility}
            dailyTraffic={newSpaceDailyTraffic}
            onDailyTrafficChange={setNewSpaceDailyTraffic}
            slots={newSpaceSlots}
            onSlotsChange={setNewSpaceSlots}
            description={newSpaceDescription}
            onDescriptionChange={setNewSpaceDescription}
          />

          <AddNewSpaceDialogRight
            priceWeekly={newSpacePriceWeekly}
            onPriceWeeklyChange={setNewSpacePriceWeekly}
            budget={newSpaceBudget}
            onBudgetChange={setNewSpaceBudget}
            startDate={newSpaceStartDate}
            onStartDateChange={setNewSpaceStartDate}
            slots={newSpaceSlots}
            onSlotsChange={setNewSpaceSlots}
            selectedLocationLabel={selectedLocationLabel}
          />
        </Box>
      </DialogContent>

      <Divider className={classes.divider} />
      <DialogActions className={classes.footer}>
        <Box className={classes.footerSpacer} />
        <Button variant="outlined" onClick={onClose} className={classes.footerCancelButton}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleAddSpace} className={classes.footerAddButton}>
          Add Space
        </Button>
      </DialogActions>
    </Dialog>
  )
}
