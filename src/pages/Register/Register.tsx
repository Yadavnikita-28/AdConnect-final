import GoogleIcon from '@mui/icons-material/Google'
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight'
import {
  Box,
  Button,
  Divider,
  MenuItem,
  TextField,
  Typography,
  Link as MuiLink,
} from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

import AuthLayout from '../../components/AuthLayout'
import { useThemeMode } from '../../theme/ThemeModeContext'
import { useRegisterStyles } from './Register.styles.ts'

export default function Register() {
  const classes = useRegisterStyles()
  const { mode } = useThemeMode()

  return (
    <AuthLayout>
      <Box className={classes.container}>
        <Typography
          variant="h4"
          sx={{
            color: mode === 'dark' ? 'rgba(255,255,255,0.92)' : '#1e293b',
            fontWeight: 700,
            fontSize: { xs: 28, sm: 34 },
          }}
        >
          Register
        </Typography>

        <Box component="form" className={classes.form}>
          <Box>
            <Typography sx={{ mb: 0.75, color: mode === 'dark' ? 'rgba(255,255,255,0.70)' : '#475569', fontWeight: 600 }}>Name</Typography>
            <TextField
              fullWidth
              placeholder="Nikita Yadav"
              variant="outlined"
              InputProps={{
                sx: {
                  bgcolor: mode === 'dark' ? 'rgba(255,255,255,0.06)' : '#f8fafc',
                  color: mode === 'dark' ? 'rgba(255,255,255,0.88)' : '#1e293b',
                  borderRadius: 2,
                  border: mode === 'dark' ? 'none' : '1px solid #e2e8f0',
                },
              }}
            />
          </Box>

          <Box>
            <Typography sx={{ mb: 0.75, color: mode === 'dark' ? 'rgba(255,255,255,0.70)' : '#475569', fontWeight: 600 }}>Email</Typography>
            <TextField
              fullWidth
              placeholder="nikita@example.com"
              variant="outlined"
              InputProps={{
                sx: {
                  bgcolor: mode === 'dark' ? 'rgba(255,255,255,0.06)' : '#f8fafc',
                  color: mode === 'dark' ? 'rgba(255,255,255,0.88)' : '#1e293b',
                  borderRadius: 2,
                  border: mode === 'dark' ? 'none' : '1px solid #e2e8f0',
                },
              }}
            />
          </Box>

          <Box>
            <Typography sx={{ mb: 0.75, color: mode === 'dark' ? 'rgba(255,255,255,0.70)' : '#475569', fontWeight: 600 }}>Phone</Typography>
            <TextField
              fullWidth
              placeholder="9876543210"
              variant="outlined"
              InputProps={{
                sx: {
                  bgcolor: mode === 'dark' ? 'rgba(255,255,255,0.06)' : '#f8fafc',
                  color: mode === 'dark' ? 'rgba(255,255,255,0.88)' : '#1e293b',
                  borderRadius: 2,
                  border: mode === 'dark' ? 'none' : '1px solid #e2e8f0',
                },
              }}
            />
          </Box>

          <Box>
            <Typography sx={{ mb: 0.75, color: mode === 'dark' ? 'rgba(255,255,255,0.70)' : '#475569', fontWeight: 600 }}>Password</Typography>
            <TextField
              fullWidth
              type="password"
              placeholder="••••••••"
              variant="outlined"
              InputProps={{
                sx: {
                  bgcolor: mode === 'dark' ? 'rgba(255,255,255,0.06)' : '#f8fafc',
                  color: mode === 'dark' ? 'rgba(255,255,255,0.88)' : '#1e293b',
                  borderRadius: 2,
                  border: mode === 'dark' ? 'none' : '1px solid #e2e8f0',
                },
              }}
            />
          </Box>

          <Box>
            <Typography sx={{ mb: 0.75, color: mode === 'dark' ? 'rgba(255,255,255,0.70)' : '#475569', fontWeight: 600 }}>Role</Typography>
            <TextField
              select
              fullWidth
              defaultValue="space-owner"
              variant="outlined"
              SelectProps={{ displayEmpty: true }}
              InputProps={{
                sx: {
                  bgcolor: mode === 'dark' ? 'rgba(255,255,255,0.06)' : '#f8fafc',
                  color: mode === 'dark' ? 'rgba(255,255,255,0.88)' : '#1e293b',
                  borderRadius: 2,
                  border: mode === 'dark' ? 'none' : '1px solid #e2e8f0',
                },
              }}
            >
              <MenuItem value="space-owner">Space Owner</MenuItem>
              <MenuItem value="advertiser">Advertiser</MenuItem>
            </TextField>
          </Box>

          <Button
            fullWidth
            size="large"
            variant="contained"
            sx={{
              mt: 0.5,
              borderRadius: 2,
              py: { xs: 1.1, sm: 1.35 },
              textTransform: 'none',
              fontWeight: 700,
              bgcolor: '#1e8e86',
              color: '#ffffff',
              '&:hover': { bgcolor: '#187a73' },
            }}
          >
            Register
          </Button>

          <Divider sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.30)' : '#cbd5e1' }}>or</Divider>

          <Button
            fullWidth
            size="large"
            variant="contained"
            startIcon={<GoogleIcon />}
            sx={{
              borderRadius: 2,
              py: { xs: 1.05, sm: 1.25 },
              textTransform: 'none',
              fontWeight: 700,
              bgcolor: '#b4373b',
              color: '#ffffff',
              '&:hover': { bgcolor: '#9f2f33' },
            }}
          >
            Continue with Google
          </Button>

          <Box sx={{ pt: { xs: 1, sm: 1.5 }, textAlign: 'center' }}>
            <Typography sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.70)' : '#475569' }}>
              Already have an account?{' '}
              <MuiLink
                component={RouterLink}
                to="/login"
                underline="hover"
                sx={{
                  color: mode === 'dark' ? '#30c7bd' : '#0891b2',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                Login <KeyboardArrowRightIcon sx={{ fontSize: 18, ml: 0.25 }} />
              </MuiLink>
            </Typography>
          </Box>
        </Box>
      </Box>
    </AuthLayout>
  )
}
