import { Box, Card, Typography } from '@mui/material'

import { useGeneralSettingsSectionStyles } from './GeneralSettingsSection.styles.ts'
import SettingsToggleRow from './SettingsToggleRow.tsx'

export type GeneralSettings = {
  emailNotifications: boolean
  smsNotifications: boolean
}

type GeneralSettingsSectionProps = {
  settings: GeneralSettings
  onToggle: (key: keyof GeneralSettings) => void
}

export default function GeneralSettingsSection({ settings, onToggle }: GeneralSettingsSectionProps) {
  const classes = useGeneralSettingsSectionStyles()

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2.5, fontSize: '1.1rem' }}>
        General Settings
      </Typography>
      <Card className={classes.card}>
        <SettingsToggleRow
          label="Email Notifications"
          checked={settings.emailNotifications}
          onChange={() => onToggle('emailNotifications')}
        />

        <SettingsToggleRow
          label="SMS Notifications"
          checked={settings.smsNotifications}
          onChange={() => onToggle('smsNotifications')}
        />
      </Card>
    </Box>
  )
}
