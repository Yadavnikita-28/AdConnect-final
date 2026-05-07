import PhotoCameraIcon from '@mui/icons-material/PhotoCamera'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import LockIcon from '@mui/icons-material/Lock'
import CreditCardIcon from '@mui/icons-material/CreditCard'
import {
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  IconButton,
  Typography,
  Divider,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import Sidebar from '../../components/layout/Sidebar'
import { useProfileStyles } from './Profile.styles.ts'
import { useThemeMode } from '../../theme/ThemeModeContext'

export default function Profile() {
  const classes = useProfileStyles()
  const navigate = useNavigate()
  const { mode } = useThemeMode()
  const [isEditMode, setIsEditMode] = useState(false)

  const handleLogout = () => {
    navigate('/')
  }

  return (
    <Box 
      className={classes.root}
      sx={{
        background: mode === 'dark'
          ? 'radial-gradient(ellipse at top, #2a2a2a 0%, #151515 40%, #000000 100%)'
          : '#f1f5f9',
      }}
    >
      <Sidebar onLogout={handleLogout} />
      <Box 
        className={classes.contentWrapper}
        sx={{
          color: mode === 'dark' ? '#fff' : '#1e293b',
        }}
      >
        <Box sx={{ maxWidth: 1100, mx: 'auto', p: 3 }}>
          {/* Header */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h4"
              component="h1"
              sx={{
                fontWeight: 700,
                mb: 1,
                color: mode === 'dark' ? '#fff' : '#1e293b',
              }}
            >
              Profile
            </Typography>
            <Typography variant="body2" sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b' }}>
              Manage your personal information
            </Typography>
          </Box>

          {/* Security Alert */}
          <Box
            sx={{
              mb: 3,
              p: 2,
              background: mode === 'dark'
                ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.05) 100%)'
                : 'linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(5, 150, 105, 0.03) 100%)',
              border: mode === 'dark' ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid rgba(16, 185, 129, 0.25)',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <CheckCircleOutlineIcon sx={{ color: '#10b981', fontSize: 24 }} />
              <Box>
                <Typography sx={{ color: mode === 'dark' ? '#fff' : '#1e293b', fontWeight: 600, fontSize: '0.95rem' }}>
                  Your profile information is up-to-date and 🔒 secured.
                </Typography>
              </Box>
            </Box>
            <Button
              variant="outlined"
              size="small"
              onClick={() => setIsEditMode(!isEditMode)}
              sx={{
                textTransform: 'none',
                borderColor: mode === 'dark' ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.4)',
                color: '#3b82f6',
                '&:hover': {
                  borderColor: '#3b82f6',
                  bgcolor: 'rgba(59, 130, 246, 0.1)',
                },
              }}
            >
              {isEditMode ? 'View Mode' : 'Edit Profile'}
            </Button>
          </Box>

          {/* Main Content Grid */}
          <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
            {/* Left Side - Profile Card */}
            <Card
              sx={{
                width: { xs: '100%', md: 320 },
                flexShrink: 0,
                background: mode === 'dark'
                  ? 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)'
                  : '#ffffff',
                border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #e2e8f0',
                borderRadius: 3,
                boxShadow: mode === 'dark'
                  ? '0 4px 20px rgba(0, 0, 0, 0.8)'
                  : '0 2px 8px rgba(0, 0, 0, 0.1)',
                p: 3,
              }}
            >
              {/* Avatar */}
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
                <Box sx={{ position: 'relative', mb: 2 }}>
                  <Avatar
                    src="https://i.pravatar.cc/150?img=1"
                    sx={{
                      width: 120,
                      height: 120,
                      border: mode === 'dark' ? '4px solid rgba(59, 130, 246, 0.3)' : '4px solid rgba(59, 130, 246, 0.2)',
                      boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      border: mode === 'dark' ? '3px solid #0a0a0a' : '3px solid #ffffff',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                        transform: 'scale(1.1)',
                      },
                      transition: 'all 0.2s',
                    }}
                  >
                    <PhotoCameraIcon sx={{ fontSize: 18, color: '#fff' }} />
                  </Box>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: mode === 'dark' ? '#fff' : '#1e293b', mb: 0.5 }}>
                  Nikita Yadav
                </Typography>
                <Typography variant="body2" sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b' }}>
                  Digital Marketing Professional
                </Typography>
              </Box>

              <Divider sx={{ mb: 3, borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : '#e2e8f0' }} />

              {/* Quick Info */}
              <Box sx={{ mb: 3 }}>
                <Typography
                  sx={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: mode === 'dark' ? 'rgba(255,255,255,0.5)' : '#64748b',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    mb: 2,
                  }}
                >
                  Personal Information
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b' }}>
                      Full Name
                    </Typography>
                    <IconButton size="small" sx={{ color: mode === 'dark' ? '#60a5fa' : '#3b82f6' }}>
                      <EditOutlinedIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: '0.9rem', fontWeight: 500, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                      Nikita Yadav
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b' }}>
                    Email
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography sx={{ fontSize: '0.9rem', color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                    nikita.yadav@example.com
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b' }}>
                    Phone Number
                  </Typography>
                  <IconButton size="small" sx={{ color: mode === 'dark' ? '#60a5fa' : '#3b82f6' }}>
                    <EditOutlinedIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>
                <Typography sx={{ fontSize: '0.9rem', color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                  +91 98765 43210
                </Typography>
              </Box>

              <Box sx={{ mb: 0 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b' }}>
                    Date of Birth
                  </Typography>
                  <IconButton size="small" sx={{ color: mode === 'dark' ? '#60a5fa' : '#3b82f6' }}>
                    <EditOutlinedIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>
                <Typography sx={{ fontSize: '0.9rem', color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                  15 March 1995
                </Typography>
              </Box>
            </Card>

            {/* Right Side - Details Cards */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
              {/* Personal Information Card */}
              <Card
                sx={{
                  background: mode === 'dark'
                    ? 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)'
                    : '#ffffff',
                  border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #e2e8f0',
                  borderRadius: 3,
                  boxShadow: mode === 'dark'
                    ? '0 4px 20px rgba(0, 0, 0, 0.8)'
                    : '0 2px 8px rgba(0, 0, 0, 0.1)',
                  p: 3,
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                    Personal Information
                  </Typography>
                  <IconButton size="small" sx={{ color: mode === 'dark' ? '#60a5fa' : '#3b82f6' }}>
                    <EditOutlinedIcon sx={{ fontSize: 20 }} />
                  </IconButton>
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3, mb: 3 }}>
                  <Box>
                    <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b', mb: 0.5 }}>
                      Full Name
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography sx={{ fontWeight: 500, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                        Nikita Yadav
                      </Typography>
                      <IconButton size="small" sx={{ color: mode === 'dark' ? '#60a5fa' : '#3b82f6' }}>
                        <EditOutlinedIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Box>
                  </Box>

                  <Box>
                    <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b', mb: 0.5 }}>
                      Email
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography sx={{ fontWeight: 500, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                        nikita.yadav@example.com
                      </Typography>
                      <Chip
                        label="Unverified"
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.7rem',
                          bgcolor: 'rgba(245, 158, 11, 0.15)',
                          color: '#f59e0b',
                          border: '1px solid rgba(245, 158, 11, 0.3)',
                        }}
                      />
                    </Box>
                    <Button
                      size="small"
                      sx={{
                        textTransform: 'none',
                        fontSize: '0.75rem',
                        color: '#3b82f6',
                        p: 0,
                        minWidth: 'auto',
                        mt: 0.5,
                        '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' },
                      }}
                    >
                      Verify
                    </Button>
                  </Box>

                  <Box>
                    <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b', mb: 0.5 }}>
                      Phone Number
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography sx={{ fontWeight: 500, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                        +91 98765 43210
                      </Typography>
                      <IconButton size="small" sx={{ color: mode === 'dark' ? '#60a5fa' : '#3b82f6' }}>
                        <EditOutlinedIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Box>
                  </Box>

                  <Box>
                    <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b', mb: 0.5 }}>
                      Date of Birth
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography sx={{ fontWeight: 500, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                        15 March 1995
                      </Typography>
                      <IconButton size="small" sx={{ color: mode === 'dark' ? '#60a5fa' : '#3b82f6' }}>
                        <EditOutlinedIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Box>
                  </Box>

                  <Box>
                    <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b', mb: 0.5 }}>
                      Professional Website
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography sx={{ fontWeight: 500, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                        www.nikitayadav.com
                      </Typography>
                      <IconButton size="small" sx={{ color: mode === 'dark' ? '#60a5fa' : '#3b82f6' }}>
                        <EditOutlinedIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Box>
                  </Box>
                </Box>

                <Box>
                  <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b', mb: 0.5 }}>
                    Bio
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'start', gap: 1 }}>
                    <Typography sx={{ fontWeight: 400, color: mode === 'dark' ? 'rgba(255,255,255,0.8)' : '#475569', lineHeight: 1.6 }}>
                      Digital marketing professional with 5+ years of experience
                    </Typography>
                    <IconButton size="small" sx={{ color: mode === 'dark' ? '#60a5fa' : '#3b82f6', mt: -0.5 }}>
                      <EditOutlinedIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Box>
                </Box>
              </Card>

              {/* Verification Documents Card */}
              <Card
                sx={{
                  background: mode === 'dark'
                    ? 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)'
                    : '#ffffff',
                  border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #e2e8f0',
                  borderRadius: 3,
                  boxShadow: mode === 'dark'
                    ? '0 4px 20px rgba(0, 0, 0, 0.8)'
                    : '0 2px 8px rgba(0, 0, 0, 0.1)',
                  p: 3,
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                    Verification Documents
                  </Typography>
                  <LockIcon sx={{ fontSize: 20, color: mode === 'dark' ? 'rgba(255,255,255,0.4)' : '#94a3b8' }} />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      p: 2,
                      bgcolor: mode === 'dark' ? 'rgba(0, 0, 0, 0.3)' : '#f8fafc',
                      borderRadius: 2,
                      border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid #e2e8f0',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <CreditCardIcon sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b' }} />
                      <Box>
                        <Typography sx={{ fontWeight: 500, fontSize: '0.9rem', color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                          Aadhar Card (Last 4 Digits)
                        </Typography>
                        <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.5)' : '#64748b' }}>
                          XXXX 1234
                        </Typography>
                      </Box>
                    </Box>
                    <LockIcon sx={{ fontSize: 18, color: mode === 'dark' ? 'rgba(255,255,255,0.4)' : '#94a3b8' }} />
                  </Box>

                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      p: 2,
                      bgcolor: mode === 'dark' ? 'rgba(0, 0, 0, 0.3)' : '#f8fafc',
                      borderRadius: 2,
                      border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid #e2e8f0',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <CreditCardIcon sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b' }} />
                      <Box>
                        <Typography sx={{ fontWeight: 500, fontSize: '0.9rem', color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                          PAN Card (Last 4 Digits)
                        </Typography>
                        <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.5)' : '#64748b' }}>
                          XXXX 4321
                        </Typography>
                      </Box>
                    </Box>
                    <LockIcon sx={{ fontSize: 18, color: mode === 'dark' ? 'rgba(255,255,255,0.4)' : '#94a3b8' }} />
                  </Box>
                </Box>
              </Card>

              {/* Additional Details Card */}
              <Card
                sx={{
                  background: mode === 'dark'
                    ? 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)'
                    : '#ffffff',
                  border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #e2e8f0',
                  borderRadius: 3,
                  boxShadow: mode === 'dark'
                    ? '0 4px 20px rgba(0, 0, 0, 0.8)'
                    : '0 2px 8px rgba(0, 0, 0, 0.1)',
                  p: 3,
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                    Additional Details
                  </Typography>
                  <IconButton size="small" sx={{ color: mode === 'dark' ? '#60a5fa' : '#3b82f6' }}>
                    <EditOutlinedIcon sx={{ fontSize: 20 }} />
                  </IconButton>
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'start', gap: 2 }}>
                    <LocationOnIcon sx={{ fontSize: 20, color: mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#64748b', mt: 0.2 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.5)' : '#64748b', mb: 0.5 }}>
                        Address
                      </Typography>
                      <Typography sx={{ fontSize: '0.9rem', fontWeight: 500, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                        B-201, Connaught Place, New Delhi - 110001, India
                      </Typography>
                    </Box>
                  </Box>

                  <Box>
                    <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.5)' : '#64748b', mb: 0.5 }}>
                      Gender
                    </Typography>
                    <Typography sx={{ fontSize: '0.9rem', fontWeight: 500, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                      Female
                    </Typography>
                  </Box>

                  <Box sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}>
                    <Typography sx={{ fontSize: '0.85rem', color: mode === 'dark' ? 'rgba(255,255,255,0.5)' : '#64748b', mb: 0.5 }}>
                      LinkedIn Profile
                    </Typography>
                    <Typography sx={{ fontSize: '0.9rem', fontWeight: 500, color: '#3b82f6' }}>
                      linkedin.com/in/nikita-yadav
                    </Typography>
                  </Box>
                </Box>
              </Card>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button
                  variant="outlined"
                  sx={{
                    textTransform: 'none',
                    borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : '#cbd5e1',
                    color: mode === 'dark' ? '#fff' : '#475569',
                    '&:hover': {
                      borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.3)' : '#94a3b8',
                      bgcolor: mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : '#f8fafc',
                    },
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  sx={{
                    textTransform: 'none',
                    bgcolor: '#3b82f6',
                    color: '#fff',
                    '&:hover': {
                      bgcolor: '#2563eb',
                    },
                  }}
                >
                  Save Changes
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
