import GoogleIcon from '@mui/icons-material/Google'
import { Box, Button, Divider, Link as MuiLink, TextField, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

import AuthLayout from '../../components/AuthLayout'
import { useThemeMode } from '../../theme/ThemeModeContext'
import { useLoginStyles } from './Login.styles.ts'

export default function Login() {
  const classes = useLoginStyles()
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
          Login
        </Typography>

        <Box component="form" className={classes.form}>
          <Box>
            <Typography sx={{ mb: 0.75, color: mode === 'dark' ? 'rgba(255,255,255,0.70)' : '#475569', fontWeight: 600 }}>Email</Typography>
            <TextField
              fullWidth
              placeholder="xyz@example.com"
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
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                mb: 0.75,
              }}
            >
              <Typography sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.70)' : '#475569', fontWeight: 600 }}>Password</Typography>
              <MuiLink
                component="button"
                type="button"
                underline="hover"
                sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.65)' : '#64748b', fontSize: 14 }}
              >
                Forgot password?
              </MuiLink>
            </Box>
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
            Login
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
              Don&apos;t have an account?{' '}
              <MuiLink
                component={RouterLink}
                to="/register"
                underline="hover"
                sx={{ color: mode === 'dark' ? '#30c7bd' : '#0891b2', fontWeight: 700 }}
              >
                Register
              </MuiLink>
            </Typography>
          </Box>
        </Box>
      </Box>
    </AuthLayout>
  )
}
