import { Box, Card, Typography, TextField, Button, Switch, MenuItem, Chip, Modal, IconButton, InputAdornment, Radio, RadioGroup, FormControlLabel, Tooltip } from '@mui/material'
import LightModeIcon from '@mui/icons-material/LightMode'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import CreditCardIcon from '@mui/icons-material/CreditCard'
import CloseIcon from '@mui/icons-material/Close'
import LockIcon from '@mui/icons-material/Lock'
import PaymentIcon from '@mui/icons-material/Payment'
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SecurityIcon from '@mui/icons-material/Security'
import NotificationsIcon from '@mui/icons-material/Notifications'
import PrivacyTipIcon from '@mui/icons-material/PrivacyTip'
import SettingsIcon from '@mui/icons-material/Settings'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import TuneIcon from '@mui/icons-material/Tune'

import Sidebar from '../../components/layout/Sidebar'
import { useSettingsStyles } from './Settings.styles.ts'
import { useThemeMode } from '../../theme/ThemeModeContext'

type SettingsTab = 'general' | 'notifications' | 'security' | 'privacy' | 'payment' | 'advanced' | 'subscription'

export default function Settings() {
  const classes = useSettingsStyles()
  const navigate = useNavigate()
  const { mode, toggleMode } = useThemeMode()
  const [activeTab, setActiveTab] = useState<SettingsTab>('general')
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    marketingEmails: false,
    bookingAlerts: true,
    paymentReminders: true,
    twoFactorAuth: false,
    sessionTimeout: true,
    makeProfilePublic: true,
    dataSharing: false,
    autoConvertPrices: true,
    defaultCurrency: 'INR',
    language: 'en',
    timezone: 'Asia/Kolkata',
    autoSave: true,
    compactView: false,
  })

  // Payment modal state and handlers
  const [paymentModalOpen, setPaymentModalOpen] = useState(false)
  const handleOpenPaymentModal = () => setPaymentModalOpen(true)
  const handleClosePaymentModal = () => setPaymentModalOpen(false)

  const handleLogout = () => {
    navigate('/')
  }

  const handleToggle = (setting: keyof typeof settings) => {
    setSettings({ ...settings, [setting]: !settings[setting] })
  }

  const tabs = [
    { id: 'general' as const, label: 'General', icon: <SettingsIcon /> },
    { id: 'notifications' as const, label: 'Notifications', icon: <NotificationsIcon /> },
    { id: 'security' as const, label: 'Security', icon: <SecurityIcon /> },
    { id: 'privacy' as const, label: 'Privacy', icon: <PrivacyTipIcon /> },
    { id: 'payment' as const, label: 'Payment', icon: <PaymentIcon /> },
    { id: 'subscription' as const, label: 'Subscription Plan', icon: <InfoOutlinedIcon /> },
    { id: 'advanced' as const, label: 'Advanced', icon: <TuneIcon /> },
  ]

  const cardStyle = {
    background: mode === 'dark'
      ? 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)'
      : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #ffffff 100%)',
    border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(203, 213, 225, 0.5)',
    borderRadius: 3,
    p: 3,
    mb: 3,
    boxShadow: mode === 'dark'
      ? '0 4px 20px rgba(0, 0, 0, 0.8)'
      : '0 4px 20px rgba(0, 0, 0, 0.08)',
  }

  const rowStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    py: 2,
    borderBottom: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(226, 232, 240, 0.8)',
    '&:last-child': { borderBottom: 'none' },
  }

  return (
    <Box className={classes.root}>
      <Sidebar onLogout={handleLogout} />
      <Box className={classes.contentWrapper}>
        <Box sx={{ display: 'flex', gap: 3, maxWidth: 1400, mx: 'auto' }}>
          {/* Left Sidebar Navigation */}
          <Box
            sx={{
              width: 260,
              flexShrink: 0,
              position: 'sticky',
              top: 32,
              height: 'fit-content',
            }}
          >
            <Card
              sx={{
                background: mode === 'dark'
                  ? 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)'
                  : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #ffffff 100%)',
                border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(203, 213, 225, 0.5)',
                borderRadius: 3,
                overflow: 'hidden',
                boxShadow: mode === 'dark'
                  ? '0 4px 20px rgba(0, 0, 0, 0.8)'
                  : '0 4px 20px rgba(0, 0, 0, 0.08)',
              }}
            >
              <Box sx={{ p: 3, borderBottom: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(226, 232, 240, 0.8)' }}>
                <Typography sx={{ fontWeight: 700, fontSize: '1.1rem', color: mode === 'dark' ? '#fff' : '#0f172a' }}>
                  Settings
                </Typography>
                <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', mt: 0.5 }}>
                  Manage your preferences
                </Typography>
              </Box>
              {tabs.map((tab) => (
                <Box
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    p: 2,
                    cursor: 'pointer',
                    bgcolor: activeTab === tab.id ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                    borderLeft: activeTab === tab.id ? '3px solid #3b82f6' : '3px solid transparent',
                    transition: 'all 0.2s',
                    '&:hover': {
                      bgcolor: 'rgba(59, 130, 246, 0.08)',
                    },
                  }}
                >
                  <Box sx={{ color: activeTab === tab.id ? '#60a5fa' : mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', display: 'flex' }}>
                    {tab.icon}
                  </Box>
                  <Typography
                    sx={{
                      color: activeTab === tab.id ? (mode === 'dark' ? '#fff' : '#0f172a') : mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(15, 23, 42, 0.7)',
                      fontWeight: activeTab === tab.id ? 600 : 400,
                      fontSize: '0.95rem',
                    }}
                  >
                    {tab.label}
                  </Typography>
                </Box>
              ))}
            </Card>
          </Box>

          {/* Main Content Area */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            {/* General Settings */}
            {activeTab === 'general' && (
              <Box>
                <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 1 }}>
                      General Settings
                    </Typography>
                    <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.95rem' }}>
                      Manage your basic preferences and account settings.
                    </Typography>
                  </Box>
                  <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
                    <IconButton onClick={toggleMode} sx={{ ml: 2 }}>
                      {mode === 'dark' ? <LightModeIcon sx={{ color: '#ffd700' }} /> : <DarkModeIcon sx={{ color: '#222' }} />}
                    </IconButton>
                  </Tooltip>
                </Box>
                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2, fontSize: '1.05rem' }}>
                    Preferences
                  </Typography>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)', mb: 1, fontSize: '0.9rem' }}>
                      Language
                    </Typography>
                    <TextField
                      select
                      fullWidth
                      size="small"
                      value={settings.language}
                      onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          bgcolor: mode === 'dark' ? 'rgba(0, 0, 0, 0.4)' : 'rgba(248, 250, 252, 0.8)',
                          color: mode === 'dark' ? '#fff' : '#0f172a',
                          '& fieldset': { borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(203, 213, 225, 0.5)' },
                          '&:hover fieldset': { borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(148, 163, 184, 0.5)' },
                        },
                      }}
                    >
                      <MenuItem value="en">English</MenuItem>
                      <MenuItem value="hi">Hindi</MenuItem>
                      <MenuItem value="es">Spanish</MenuItem>
                      <MenuItem value="fr">French</MenuItem>
                    </TextField>
                  </Box>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)', mb: 1, fontSize: '0.9rem' }}>
                      Timezone
                    </Typography>
                    <TextField
                      fullWidth
                      size="small"
                      value={settings.timezone}
                      onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          bgcolor: mode === 'dark' ? 'rgba(0, 0, 0, 0.4)' : 'rgba(248, 250, 252, 0.8)',
                          color: mode === 'dark' ? '#fff' : '#0f172a',
                          '& fieldset': { borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(203, 213, 225, 0.5)' },
                          '&:hover fieldset': { borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(148, 163, 184, 0.5)' },
                        },
                      }}
                    />
                  </Box>
                  <Box sx={rowStyle}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>Profile Visibility</Typography>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                        Make your profile visible to others
                      </Typography>
                    </Box>
                    <Switch checked={settings.makeProfilePublic} onChange={() => handleToggle('makeProfilePublic')} />
                  </Box>
                  <Box sx={rowStyle}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>Compact View</Typography>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                        Enable compact layout for settings
                      </Typography>
                    </Box>
                    <Switch checked={settings.compactView} onChange={() => handleToggle('compactView')} />
                  </Box>
                </Card>
              </Box>
            )}

            {/* Subscription Plan Tab */}
            {activeTab === 'subscription' && (
              <Box>
                <Box sx={{ mb: 4 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 1 }}>
                    Subscription Plans
                  </Typography>
                  <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.95rem' }}>
                    Choose the plan that best fits your needs and unlock more features.
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                  {/* Starter Plan */}
                  <Card sx={{ ...cardStyle, minWidth: 280, flex: 1, borderColor: '#38bdf8' }}>
                    <Typography sx={{ fontWeight: 700, color: '#38bdf8', fontSize: '1.2rem', mb: 1 }}>Starter</Typography>
                    <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2 }}>Free forever</Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 2 }}>
                      <Typography sx={{ color: 'success.light', fontWeight: 500 }}>✔ Basic Ad Space Listing</Typography>
                      <Typography sx={{ color: 'success.light', fontWeight: 500 }}>✔ Limited Search Access</Typography>
                      <Typography sx={{ color: 'success.light', fontWeight: 500 }}>✔ Community Support</Typography>
                    </Box>
                    <Chip label="Current Plan" color="info" size="small" />
                  </Card>
                  {/* Growth Plan */}
                  <Card sx={{ ...cardStyle, minWidth: 280, flex: 1, borderColor: '#a78bfa' }}>
                    <Typography sx={{ fontWeight: 700, color: '#a78bfa', fontSize: '1.2rem', mb: 1 }}>Growth</Typography>
                    <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2 }}>₹499/month</Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 2 }}>
                      <Typography sx={{ color: 'success.light', fontWeight: 500 }}>✔ Unlimited Listings</Typography>
                      <Typography sx={{ color: 'success.light', fontWeight: 500 }}>✔ Advanced Search & Filters</Typography>
                      <Typography sx={{ color: 'success.light', fontWeight: 500 }}>✔ Priority Email Support</Typography>
                      <Typography sx={{ color: 'success.light', fontWeight: 500 }}>✔ Analytics Dashboard</Typography>
                    </Box>
                    <Button variant="contained" color="primary" sx={{ textTransform: 'none', fontWeight: 600 }}>Upgrade</Button>
                  </Card>
                  {/* Pro Plan */}
                  <Card sx={{ ...cardStyle, minWidth: 280, flex: 1, borderColor: '#f59e42' }}>
                    <Typography sx={{ fontWeight: 700, color: '#f59e42', fontSize: '1.2rem', mb: 1 }}>Pro</Typography>
                    <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2 }}>₹1499/month</Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 2 }}>
                      <Typography sx={{ color: 'success.light', fontWeight: 500 }}>✔ Everything in Growth</Typography>
                      <Typography sx={{ color: 'success.light', fontWeight: 500 }}>✔ Featured Placement</Typography>
                      <Typography sx={{ color: 'success.light', fontWeight: 500 }}>✔ Dedicated Account Manager</Typography>
                      <Typography sx={{ color: 'success.light', fontWeight: 500 }}>✔ Early Access to New Features</Typography>
                    </Box>
                    <Button variant="contained" color="warning" sx={{ textTransform: 'none', fontWeight: 600 }}>Go Pro</Button>
                  </Card>
                </Box>

              </Box>
            )}



            {/* Notifications Settings */}
            {activeTab === 'notifications' && (
              <Box>
                <Box sx={{ mb: 4 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 1 }}>
                    Notification Settings
                  </Typography>
                  <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.95rem' }}>
                    Manage how and when you receive notifications
                  </Typography>
                </Box>

                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2, fontSize: '1.05rem' }}>
                    Email Notifications
                  </Typography>
                  <Box sx={rowStyle}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>All Email Notifications</Typography>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                        Receive email updates about your account
                      </Typography>
                    </Box>
                    <Switch checked={settings.emailNotifications} onChange={() => handleToggle('emailNotifications')} />
                  </Box>
                  <Box sx={rowStyle}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>Booking Alerts</Typography>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                        Get notified when someone books your ad space
                      </Typography>
                    </Box>
                    <Switch checked={settings.bookingAlerts} onChange={() => handleToggle('bookingAlerts')} />
                  </Box>
                  <Box sx={rowStyle}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>Payment Reminders</Typography>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                        Reminders about upcoming or overdue payments
                      </Typography>
                    </Box>
                    <Switch checked={settings.paymentReminders} onChange={() => handleToggle('paymentReminders')} />
                  </Box>
                  <Box sx={rowStyle}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>Marketing Emails</Typography>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                        Promotional offers and platform updates
                      </Typography>
                    </Box>
                    <Switch checked={settings.marketingEmails} onChange={() => handleToggle('marketingEmails')} />
                  </Box>
                </Card>

                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2, fontSize: '1.05rem' }}>
                    Push Notifications
                  </Typography>
                  <Box sx={rowStyle}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>Push Notifications</Typography>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                        Receive push notifications on your device
                      </Typography>
                    </Box>
                    <Switch checked={settings.pushNotifications} onChange={() => handleToggle('pushNotifications')} />
                  </Box>
                </Card>

                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2, fontSize: '1.05rem' }}>
                    SMS Notifications
                  </Typography>
                  <Box sx={rowStyle}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>SMS Alerts</Typography>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                        Receive important alerts via text message
                      </Typography>
                    </Box>
                    <Switch checked={settings.smsNotifications} onChange={() => handleToggle('smsNotifications')} />
                  </Box>
                </Card>
              </Box>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <Box>
                <Box sx={{ mb: 4 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 1 }}>
                    Security Settings
                  </Typography>
                  <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.95rem' }}>
                    Protect your account and manage security preferences
                  </Typography>
                </Box>

                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2, fontSize: '1.05rem' }}>
                    Account Security
                  </Typography>
                  <Box sx={rowStyle}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>Two-Factor Authentication</Typography>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                        Add an extra layer of security to your account
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Chip
                        label={settings.twoFactorAuth ? 'Enabled' : 'Disabled'}
                        size="small"
                        sx={{
                          bgcolor: settings.twoFactorAuth ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                          color: settings.twoFactorAuth ? '#4ade80' : '#f87171',
                          border: `1px solid ${settings.twoFactorAuth ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
                        }}
                      />
                      <Switch checked={settings.twoFactorAuth} onChange={() => handleToggle('twoFactorAuth')} />
                    </Box>
                  </Box>
                  <Box sx={rowStyle}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>Session Timeout</Typography>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                        Automatically log out after 30 minutes of inactivity
                      </Typography>
                    </Box>
                    <Switch checked={settings.sessionTimeout} onChange={() => handleToggle('sessionTimeout')} />
                  </Box>
                </Card>

                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 3, fontSize: '1.05rem' }}>
                    Password Management
                  </Typography>
                  <Box sx={{ display: 'grid', gap: 2.5 }}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)', mb: 1, fontSize: '0.9rem' }}>
                        Current Password
                      </Typography>
                      <TextField
                        fullWidth
                        type="password"
                        placeholder="Enter current password"
                        size="small"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            bgcolor: mode === 'dark' ? 'rgba(0, 0, 0, 0.4)' : 'rgba(248, 250, 252, 0.8)',
                            color: mode === 'dark' ? '#fff' : '#0f172a',
                            '& fieldset': { borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(203, 213, 225, 0.5)' },
                            '&:hover fieldset': { borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(148, 163, 184, 0.5)' },
                          },
                        }}
                      />
                    </Box>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)', mb: 1, fontSize: '0.9rem' }}>
                        New Password
                      </Typography>
                      <TextField
                        fullWidth
                        type="password"
                        placeholder="Enter new password"
                        size="small"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            bgcolor: mode === 'dark' ? 'rgba(0, 0, 0, 0.4)' : 'rgba(248, 250, 252, 0.8)',
                            color: mode === 'dark' ? '#fff' : '#0f172a',
                            '& fieldset': { borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(203, 213, 225, 0.5)' },
                            '&:hover fieldset': { borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(148, 163, 184, 0.5)' },
                          },
                        }}
                      />
                    </Box>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)', mb: 1, fontSize: '0.9rem' }}>
                        Confirm New Password
                      </Typography>
                      <TextField
                        fullWidth
                        type="password"
                        placeholder="Confirm new password"
                        size="small"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            bgcolor: mode === 'dark' ? 'rgba(0, 0, 0, 0.4)' : 'rgba(248, 250, 252, 0.8)',
                            color: mode === 'dark' ? '#fff' : '#0f172a',
                            '& fieldset': { borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(203, 213, 225, 0.5)' },
                            '&:hover fieldset': { borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(148, 163, 184, 0.5)' },
                          },
                        }}
                      />
                    </Box>
                  </Box>
                  <Box sx={{ mt: 3 }}>
                    <Button
                      variant="contained"
                      sx={{
                        textTransform: 'none',
                        bgcolor: 'rgba(59, 130, 246, 0.2)',
                        color: '#fff',
                        border: '1px solid rgba(59, 130, 246, 0.5)',
                        '&:hover': {
                          bgcolor: 'rgba(59, 130, 246, 0.3)',
                        },
                      }}
                    >
                      Update Password
                    </Button>
                  </Box>
                </Card>

                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2, fontSize: '1.05rem' }}>
                    Active Sessions
                  </Typography>
                  <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.9rem', mb: 3 }}>
                    Monitor and manage your active login sessions across devices
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box
                      sx={{
                        p: 2,
                        bgcolor: mode === 'dark' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(248, 250, 252, 0.5)',
                        borderRadius: 2,
                        border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(203, 213, 225, 0.5)',
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                        <Box>
                          <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500, mb: 0.5 }}>Current Session</Typography>
                          <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                            MacOS • Chrome • Mumbai, India
                          </Typography>
                          <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(15, 23, 42, 0.5)', fontSize: '0.8rem', mt: 0.5 }}>
                            Last active: Just now
                          </Typography>
                        </Box>
                        <Chip
                          label="Active"
                          size="small"
                          sx={{
                            bgcolor: 'rgba(34, 197, 94, 0.2)',
                            color: '#4ade80',
                            border: '1px solid rgba(34, 197, 94, 0.3)',
                          }}
                        />
                      </Box>
                    </Box>
                  </Box>
                </Card>
              </Box>
            )}

            {/* Privacy Settings */}
            {activeTab === 'privacy' && (
              <Box>
                <Box sx={{ mb: 4 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 1 }}>
                    Privacy Settings
                  </Typography>
                  <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.95rem' }}>
                    Control your data and privacy preferences
                  </Typography>
                </Box>

                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2, fontSize: '1.05rem' }}>
                    Profile Privacy
                  </Typography>
                  <Box sx={rowStyle}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>Public Profile</Typography>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                        Make your profile visible to other users
                      </Typography>
                    </Box>
                    <Switch checked={settings.makeProfilePublic} onChange={() => handleToggle('makeProfilePublic')} />
                  </Box>
                </Card>

                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2, fontSize: '1.05rem' }}>
                    Data Sharing
                  </Typography>
                  <Box sx={rowStyle}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>Analytics & Usage Data</Typography>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                        Help improve our service by sharing anonymous usage data
                      </Typography>
                    </Box>
                    <Switch checked={settings.dataSharing} onChange={() => handleToggle('dataSharing')} />
                  </Box>
                </Card>

                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2, fontSize: '1.05rem' }}>
                    Data Management
                  </Typography>
                  <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.9rem', mb: 3 }}>
                    Download or delete your personal data
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <Button
                      variant="outlined"
                      sx={{
                        textTransform: 'none',
                        borderColor: 'rgba(59, 130, 246, 0.5)',
                        color: '#93c5fd',
                        '&:hover': {
                          borderColor: 'rgba(59, 130, 246, 0.7)',
                          bgcolor: 'rgba(59, 130, 246, 0.1)',
                        },
                      }}
                    >
                      Download My Data
                    </Button>
                    <Button
                      variant="outlined"
                      sx={{
                        textTransform: 'none',
                        borderColor: 'rgba(239, 68, 68, 0.5)',
                        color: '#f87171',
                        '&:hover': {
                          borderColor: 'rgba(239, 68, 68, 0.7)',
                          bgcolor: 'rgba(239, 68, 68, 0.1)',
                        },
                      }}
                    >
                      Delete Account
                    </Button>
                  </Box>
                </Card>
              </Box>
            )}

            {/* Payment Settings */}
            {activeTab === 'payment' && (
              <Box>
                <Box sx={{ mb: 4 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 1 }}>
                    Payment Settings
                  </Typography>
                  <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.95rem' }}>
                    Manage your payment preferences and methods
                  </Typography>
                </Box>

                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2, fontSize: '1.05rem' }}>
                    Currency Preferences
                  </Typography>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)', mb: 1, fontSize: '0.9rem' }}>
                      Default Currency
                    </Typography>
                    <TextField
                      select
                      fullWidth
                      size="small"
                      value={settings.defaultCurrency}
                      onChange={(e) => setSettings({ ...settings, defaultCurrency: e.target.value })}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          bgcolor: mode === 'dark' ? 'rgba(0, 0, 0, 0.4)' : 'rgba(248, 250, 252, 0.8)',
                          color: mode === 'dark' ? '#fff' : '#0f172a',
                          '& fieldset': { borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(203, 213, 225, 0.5)' },
                          '&:hover fieldset': { borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(148, 163, 184, 0.5)' },
                        },
                      }}
                    >
                      <MenuItem value="INR">₹ INR - Indian Rupee</MenuItem>
                      <MenuItem value="USD">$ USD - US Dollar</MenuItem>
                      <MenuItem value="EUR">€ EUR - Euro</MenuItem>
                      <MenuItem value="GBP">£ GBP - British Pound</MenuItem>
                    </TextField>
                  </Box>
                  <Box sx={rowStyle}>
                    <Box>
                      <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>Auto-Convert Prices</Typography>
                      <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                        Automatically convert prices to your default currency
                      </Typography>
                    </Box>
                    <Switch checked={settings.autoConvertPrices} onChange={() => handleToggle('autoConvertPrices')} />
                  </Box>
                </Card>

                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2, fontSize: '1.05rem' }}>
                    Payment Methods
                  </Typography>
                  <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.9rem', mb: 3 }}>
                    Manage your saved payment methods
                  </Typography>
                  <Box
                    sx={{
                      p: 3,
                      bgcolor: mode === 'dark' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(248, 250, 252, 0.5)',
                      borderRadius: 2,
                      border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(203, 213, 225, 0.5)',
                      textAlign: 'center',
                    }}
                  >
                    <Typography sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.7)' : '#0f172a', mb: 2 }}>
                      No payment methods added yet
                    </Typography>
                    <Button
                      variant="contained"
                      sx={{
                        textTransform: 'none',
                        bgcolor: '#3b82f6',
                        color: '#fff',
                        mt: 1,
                        '&:hover': {
                          bgcolor: '#2563eb',
                        },
                      }}
                      onClick={handleOpenPaymentModal}
                    >
                      Add Payment Method
                    </Button>
                  </Box>

                  {/* Redesigned Payment Gateway Modal */}
                  <Modal
                    open={paymentModalOpen}
                    onClose={handleClosePaymentModal}
                    aria-labelledby="payment-gateway-modal-title"
                    aria-describedby="payment-gateway-modal-description"
                  >
                    <Box sx={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: 480,
                      bgcolor: mode === 'dark' ? '#18181b' : '#fafafa',
                      borderRadius: 2,
                      boxShadow: 24,
                      p: 3,
                      outline: 'none',
                      maxHeight: '90vh',
                      overflowY: 'auto',
                    }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Typography id="payment-gateway-modal-title" variant="h6" sx={{ fontWeight: 700, color: mode === 'dark' ? '#fff' : '#222' }}>
                          Select the payment method you would like to use
                        </Typography>
                        <IconButton onClick={handleClosePaymentModal}>
                          <CloseIcon sx={{ color: mode === 'dark' ? '#fff' : '#222' }} />
                        </IconButton>
                      </Box>
                      <Card sx={{ mb: 3, borderRadius: 2, boxShadow: 'none', border: mode === 'dark' ? '1px solid #333' : '1px solid #e0e0e0', bgcolor: mode === 'dark' ? '#23232b' : '#fff' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', p: 2, borderBottom: mode === 'dark' ? '1px solid #333' : '1px solid #eee' }}>
                          <LockIcon sx={{ color: '#3b82f6', mr: 1 }} />
                          <Typography sx={{ fontWeight: 600, fontSize: '1rem', color: mode === 'dark' ? '#fff' : '#222' }}>Secure Checkout</Typography>
                        </Box>
                        {/* UPI Section */}
                        <Box sx={{ p: 2, borderBottom: mode === 'dark' ? '1px solid #333' : '1px solid #eee' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <AccountBalanceIcon sx={{ color: '#3b82f6', mr: 1 }} />
                            <Typography sx={{ fontWeight: 500, color: mode === 'dark' ? '#fff' : '#222', fontSize: '1rem' }}>UPI</Typography>
                          </Box>
                          <RadioGroup row defaultValue="upiid" sx={{ mb: 2 }}>
                            <FormControlLabel value="upiid" control={<Radio />} label="UPI ID" />
                            <FormControlLabel value="qrcode" control={<Radio />} label="QR Code" />
                          </RadioGroup>
                          <TextField label="UPI ID*" size="small" fullWidth sx={{ mb: 2 }} />
                          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                            <TextField label="First name*" size="small" fullWidth defaultValue="Nikita" />
                            <TextField label="Last name*" size="small" fullWidth defaultValue="Yadav" />
                          </Box>
                          <TextField label="Pin code*" size="small" fullWidth sx={{ mb: 2 }} />
                          <Typography sx={{ color: mode === 'dark' ? '#bbb' : '#555', fontSize: '0.95rem', mb: 2 }}>
                            UPI has a daily recurring transaction limit of ₹25,000.00
                          </Typography>
                          <Button variant="contained" sx={{ bgcolor: '#0a66c2', '&:hover': { bgcolor: '#004182' }, borderRadius: 2, fontWeight: 600 }} fullWidth>
                            Continue
                          </Button>
                        </Box>
                        {/* Card Section */}
                        <Box sx={{ p: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <Typography sx={{ fontWeight: 500, color: mode === 'dark' ? '#fff' : '#222', fontSize: '1rem', mr: 1 }}>Credit/Debit card</Typography>
                            <PaymentIcon sx={{ color: '#1976d2', mr: 1 }} />
                            <CreditCardIcon sx={{ color: '#1976d2', mr: 1 }} />
                            <CreditCardIcon sx={{ color: '#e65100', mr: 1 }} />
                            <CreditCardIcon sx={{ color: '#43a047' }} />
                          </Box>
                          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                            <TextField label="First name*" size="small" fullWidth defaultValue="Nikita" />
                            <TextField label="Last name*" size="small" fullWidth defaultValue="Yadav" />
                          </Box>
                          <TextField label="Credit or debit card number*" size="small" fullWidth sx={{ mb: 2 }} />
                          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                            <TextField label="Expiration date*" size="small" fullWidth />
                            <TextField label="Security code*" size="small" fullWidth InputProps={{ endAdornment: <InputAdornment position="end"><CreditCardIcon sx={{ color: '#3b82f6' }} /></InputAdornment> }} />
                          </Box>
                          <TextField label="Country" size="small" fullWidth select defaultValue="India" sx={{ mb: 2 }}>
                            <MenuItem value="India">India</MenuItem>
                            <MenuItem value="USA">USA</MenuItem>
                            <MenuItem value="UK">UK</MenuItem>
                            <MenuItem value="Other">Other</MenuItem>
                          </TextField>
                          <TextField label="Postal code*" size="small" fullWidth sx={{ mb: 2 }} />
                          <Typography sx={{ color: mode === 'dark' ? '#bbb' : '#555', fontSize: '0.95rem', mb: 2 }}>
                            By clicking "Add card" you are consenting to LinkedIn managing your card details in accordance with the Reserve Bank of India regulations. <a href="#" style={{ color: '#0a66c2', textDecoration: 'underline' }}>Learn more</a>
                          </Typography>
                          <Button variant="contained" sx={{ bgcolor: '#0a66c2', '&:hover': { bgcolor: '#004182' }, borderRadius: 2, fontWeight: 600 }} fullWidth>
                            Add card
                          </Button>
                        </Box>
                      </Card>
                    </Box>
                  </Modal>
                </Card>
              </Box>
            )}

            {/* Advanced Settings */}
            {activeTab === 'advanced' && (
              <Box>
                <Box sx={{ mb: 4 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 1 }}>
                    Advanced Settings
                  </Typography>
                  <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.95rem' }}>
                    Advanced configuration and developer options
                  </Typography>
                </Box>

                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2, fontSize: '1.05rem' }}>
                    Developer Options
                  </Typography>
                  <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.9rem', mb: 3 }}>
                    API keys and developer tools for integration
                  </Typography>
                  <Box
                    sx={{
                      p: 3,
                      bgcolor: mode === 'dark' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(248, 250, 252, 0.5)',
                      borderRadius: 2,
                      border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(203, 213, 225, 0.5)',
                      mb: 2,
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Box>
                        <Typography sx={{ color: mode === 'dark' ? '#fff' : '#0f172a', fontWeight: 500 }}>API Access</Typography>
                        <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.85rem' }}>
                          Generate API keys for external integrations
                        </Typography>
                      </Box>
                      <Button
                        variant="outlined"
                        size="small"
                        sx={{
                          textTransform: 'none',
                          borderColor: 'rgba(59, 130, 246, 0.5)',
                          color: '#93c5fd',
                          '&:hover': {
                            borderColor: 'rgba(59, 130, 246, 0.7)',
                            bgcolor: 'rgba(59, 130, 246, 0.1)',
                          },
                        }}
                      >
                        Generate Key
                      </Button>
                    </Box>
                  </Box>
                </Card>

                <Card sx={cardStyle}>
                  <Typography sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#0f172a', mb: 2, fontSize: '1.05rem' }}>
                    Data Export/Import
                  </Typography>
                  <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.9rem', mb: 3 }}>
                    Export or import your settings and data
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <Button
                      variant="outlined"
                      sx={{
                        textTransform: 'none',
                        borderColor: 'rgba(59, 130, 246, 0.5)',
                        color: '#93c5fd',
                        '&:hover': {
                          borderColor: 'rgba(59, 130, 246, 0.7)',
                          bgcolor: 'rgba(59, 130, 246, 0.1)',
                        },
                      }}
                    >
                      Export Settings
                    </Button>
                    <Button
                      variant="outlined"
                      sx={{
                        textTransform: 'none',
                        borderColor: 'rgba(59, 130, 246, 0.5)',
                        color: '#93c5fd',
                        '&:hover': {
                          borderColor: 'rgba(59, 130, 246, 0.7)',
                          bgcolor: 'rgba(59, 130, 246, 0.1)',
                        },
                      }}
                    >
                      Import Settings
                    </Button>
                  </Box>
                </Card>

                <Card
                  sx={{
                    ...cardStyle,
                    border: mode === 'dark' ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(239, 68, 68, 0.4)',
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 600,
                      color: mode === 'dark' ? '#f87171' : '#dc2626',
                      mb: 2,
                      fontSize: '1.05rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <InfoOutlinedIcon sx={{ fontSize: 20 }} />
                    Danger Zone
                  </Typography>
                  <Typography sx={{ color: mode === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(15, 23, 42, 0.6)', fontSize: '0.9rem', mb: 3 }}>
                    Irreversible actions that affect your account
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Button
                      variant="outlined"
                      sx={{
                        textTransform: 'none',
                        borderColor: 'rgba(239, 68, 68, 0.5)',
                        color: '#f87171',
                        justifyContent: 'flex-start',
                        '&:hover': {
                          borderColor: 'rgba(239, 68, 68, 0.7)',
                          bgcolor: 'rgba(239, 68, 68, 0.1)',
                        },
                      }}
                    >
                      Clear All Data
                    </Button>
                    <Button
                      variant="outlined"
                      sx={{
                        textTransform: 'none',
                        borderColor: 'rgba(239, 68, 68, 0.5)',
                        color: '#f87171',
                        justifyContent: 'flex-start',
                        '&:hover': {
                          borderColor: 'rgba(239, 68, 68, 0.7)',
                          bgcolor: 'rgba(239, 68, 68, 0.1)',
                        },
                      }}
                    >
                      Deactivate Account
                    </Button>
                  </Box>
                </Card>
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
