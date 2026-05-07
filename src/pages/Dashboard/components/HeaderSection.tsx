import { Box, Button, Typography } from '@mui/material'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

import { useHeaderSectionStyles } from './HeaderSection.styles.ts'

export type HeaderSectionProps = {
  userName: string
  userAvatar: string
}

export default function HeaderSection({ userName, userAvatar }: HeaderSectionProps) {
  const classes = useHeaderSectionStyles()

  return (
    <Box className={classes.root}>
      <Typography className={classes.welcome}>
        Welcome back,{` `}
        <Box component="span" className={classes.userName}>
          {userName}!
        </Box>
      </Typography>

      <Box className={classes.actions}>
        <Button variant="outlined" className={classes.lockButton}>
          <LockOutlinedIcon sx={{ fontSize: 18 }} />
        </Button>

        <Button variant="outlined" className={classes.profileButton}>
          <Box component="img" src={userAvatar} alt={userName} className={classes.avatar} />
          <Typography className={classes.profileName}>{userName}</Typography>
          <KeyboardArrowDownIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.65)' }} />
        </Button>
      </Box>
    </Box>
  )
}
