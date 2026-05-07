import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Avatar, Typography, Button } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { useNavigate, useLocation } from 'react-router-dom'
import logo from '../../assets/images/logo.svg'

import { defaultUserProfile } from '../../mock/auth/defaultUser'
import { sidebarMenuItems } from '../../mock/navigation/sidebarMenu'

type SidebarProps = {
  onLogout?: () => void
}

export default function Sidebar({ onLogout }: SidebarProps) {
  const theme = useTheme()
  const navigate = useNavigate()
  const location = useLocation()

  const user = (() => {
    const stored = localStorage.getItem('currentUser')
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as { name?: string; email?: string; avatar?: string }
        return {
          name: parsed.name || defaultUserProfile.name,
          email: parsed.email || defaultUserProfile.email,
          avatar: parsed.avatar || defaultUserProfile.avatar,
        }
      } catch {
        // ignore
      }
    }
    return defaultUserProfile
  })()

  return (
    <Box
      sx={{
        width: 240,
        height: '100vh',
        background:
          theme.palette.mode === 'dark'
            ? 'linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 50%, #0a0a0a 100%)'
            : 'linear-gradient(180deg, #f9fafb 0%, #e5e7eb 45%, #e5e7eb 100%)',
        borderRight:
          theme.palette.mode === 'dark'
            ? '1px solid rgba(255,255,255,0.12)'
            : '1px solid rgba(15,23,42,0.08)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0,
        top: 0,
        boxShadow:
          theme.palette.mode === 'dark'
            ? '4px 0 24px rgba(0,0,0,0.8)'
            : '4px 0 20px rgba(15,23,42,0.08)',
      }}
    >
      {/* Logo */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }} onClick={() => navigate('/home')} style={{ cursor: 'pointer' }}>
        <Box component="img" src={logo} alt="AdConnect" sx={{ width: 32, height: 32 }} />
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            fontSize: '1.25rem',
            color: theme.palette.mode === 'dark' ? '#fff' : theme.palette.text.primary,
          }}
        >
          AdConnect
        </Typography>
      </Box>

      {/* User Profile */}
      <Box sx={{ 
        px: 2, 
        py: 2.5, 
        display: 'flex', 
        alignItems: 'center', 
        gap: 1.5, 
        borderBottom:
          theme.palette.mode === 'dark'
            ? '1px solid rgba(255,255,255,0.12)'
            : '1px solid rgba(15,23,42,0.06)',
        background:
          theme.palette.mode === 'dark'
            ? 'rgba(255,255,255,0.04)'
            : 'rgba(15,23,42,0.03)',
      }}>
        <Avatar
          src={user.avatar}
          alt={user.name}
          sx={{ 
            width: 42, 
            height: 42,
            border: '2px solid rgba(255,255,255,0.2)',
          }}
        />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            variant="body2"
            sx={{ fontWeight: 700, fontSize: '0.9rem', color: theme.palette.text.primary }}
          >
            {user.name}
          </Typography>
        </Box>
      </Box>

      {/* Navigation Menu */}
      <List sx={{ flex: 1, py: 2 }}>
        {sidebarMenuItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <ListItem key={item.label} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  mx: 1.5,
                  borderRadius: 2,
                  background: isActive
                    ? theme.palette.mode === 'dark'
                      ? 'linear-gradient(135deg, rgba(80, 80, 80, 0.5) 0%, rgba(60, 60, 60, 0.4) 100%)'
                      : 'linear-gradient(135deg, rgba(191,219,254,0.85) 0%, rgba(147,197,253,0.9) 100%)'
                    : 'transparent',
                  color: isActive
                    ? theme.palette.mode === 'dark'
                      ? '#fff'
                      : '#0f172a'
                    : theme.palette.mode === 'dark'
                      ? 'rgba(255,255,255,0.7)'
                      : 'rgba(15,23,42,0.7)',
                  border: isActive
                    ? theme.palette.mode === 'dark'
                      ? '1px solid rgba(255, 255, 255, 0.2)'
                      : '1px solid rgba(37, 99, 235, 0.6)'
                    : '1px solid transparent',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    background: isActive
                      ? theme.palette.mode === 'dark'
                        ? 'linear-gradient(135deg, rgba(90, 90, 90, 0.6) 0%, rgba(70, 70, 70, 0.5) 100%)'
                        : 'linear-gradient(135deg, rgba(191,219,254,0.9) 0%, rgba(147,197,253,0.95) 100%)'
                      : theme.palette.mode === 'dark'
                        ? 'rgba(255,255,255,0.08)'
                        : 'rgba(15,23,42,0.04)',
                    transform: 'translateX(4px)',
                  },
                }}
              >
                <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.label} 
                  primaryTypographyProps={{ 
                    fontSize: '0.875rem',
                    fontWeight: isActive ? 700 : 500 
                  }} 
                />
              </ListItemButton>
            </ListItem>
          )
        })}
      </List>

      {/* Logout Button */}
      <Box sx={{ p: 2, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
        <Button
          fullWidth
          variant="outlined"
          onClick={onLogout}
          sx={{
            color: theme.palette.mode === 'dark' ? '#fff' : theme.palette.text.primary,
            borderColor:
              theme.palette.mode === 'dark'
                ? 'rgba(255,255,255,0.25)'
                : 'rgba(15,23,42,0.16)',
            borderRadius: 2,
            py: 1,
            fontWeight: 600,
            transition: 'all 0.2s ease',
            '&:hover': {
              borderColor:
                theme.palette.mode === 'dark'
                  ? 'rgba(255,255,255,0.5)'
                  : 'rgba(15,23,42,0.3)',
              bgcolor:
                theme.palette.mode === 'dark'
                  ? 'rgba(255, 255, 255, 0.08)'
                  : 'rgba(15,23,42,0.04)',
              transform: 'translateY(-2px)',
            },
          }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  )
}
