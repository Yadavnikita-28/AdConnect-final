import { Link } from 'react-router-dom'
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  Box,
  Divider,
} from '@mui/material'
import FacebookIcon from '@mui/icons-material/Facebook'
import GoogleIcon from '@mui/icons-material/Google'
import { useThemeMode } from '../../theme/ThemeModeContext'

type MemberLoginCardProps = {
  onLogin?: () => void
}

export default function MemberLoginCard({ onLogin }: MemberLoginCardProps) {
  const { mode } = useThemeMode()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onLogin?.()
  }

  return (
    <Card
      component="aside"
      sx={{
        backgroundColor: mode === 'dark' ? 'rgba(10, 10, 10, 0.9)' : 'rgba(255, 255, 255, 0.98)',
        border: mode === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '2px solid #cbd5e1',
        borderRadius: 3,
        boxShadow: mode === 'dark' ? '0 20px 50px rgba(0, 0, 0, 0.6)' : '0 8px 24px rgba(0, 0, 0, 0.2)',
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Typography variant="h3" component="h3" sx={{ mb: 1.5, fontSize: '1.125rem', fontWeight: 700, color: mode === 'dark' ? '#ffffff' : '#1e293b' }}>
          Member Login
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            fullWidth
            label="Username"
            variant="outlined"
            autoComplete="username"
            size="small"
            sx={{ mb: 1.5 }}
            InputLabelProps={{ sx: { fontSize: '0.875rem' } }}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
            autoComplete="current-password"
            size="small"
            sx={{ mb: 1.5 }}
            InputLabelProps={{ sx: { fontSize: '0.875rem' } }}
          />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
            <FormControlLabel
              control={
                <Checkbox 
                  size="small" 
                  sx={{ 
                    color: mode === 'dark' ? 'rgba(255,255,255,0.5)' : '#475569',
                    '&.Mui-checked': {
                      color: mode === 'dark' ? '#3b82f6' : '#2563eb',
                    },
                    '& .MuiSvgIcon-root': {
                      fontSize: 20,
                      border: mode === 'dark' ? 'none' : '2px solid #94a3b8',
                      borderRadius: '4px',
                    },
                  }} 
                />
              }
              label={<Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600, color: mode === 'dark' ? '#ffffff' : '#1e293b' }}>Remember Me</Typography>}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="small"
              sx={{ px: 2.5, py: 0.75, fontSize: '0.875rem' }}
            >
              Login
            </Button>
          </Box>

          <Box sx={{ textAlign: 'center', mb: 1.5 }}>
            <Button
              variant="text"
              size="small"
              sx={{ 
                color: mode === 'dark' ? '#bbb' : '#ef4444', 
                fontSize: '0.75rem', 
                fontWeight: 600,
                textTransform: 'none', 
                mb: 0.5, 
                display: 'block',
                '&:hover': {
                  color: mode === 'dark' ? '#fff' : '#dc2626',
                  textDecoration: 'underline',
                },
              }}
            >
              Forgot Password?
            </Button>
            <Typography variant="body2" sx={{ color: mode === 'dark' ? '#bbb' : '#1e293b', fontSize: '0.75rem', fontWeight: 600 }}>
              Don't have an account?{' '}
              <Link to="/register" style={{ color: mode === 'dark' ? 'white' : '#2563eb', textDecoration: 'underline', fontWeight: 700 }}>
                Sign Up
              </Link>
            </Typography>
          </Box>

          <Divider sx={{ my: 1.5 }}>
            <Typography variant="caption" sx={{ color: mode === 'dark' ? '#666' : '#64748b', fontSize: '0.625rem', fontWeight: 600 }}>
              Or login with:
            </Typography>
          </Divider>

          <Button
            fullWidth
            variant="contained"
            startIcon={<FacebookIcon sx={{ fontSize: 16 }} />}
            sx={{
              mb: 0.75,
              bgcolor: '#3b5998',
              fontSize: '0.75rem',
              py: 0.75,
              '&:hover': { bgcolor: '#2d4373' },
            }}
          >
            Login with Facebook
          </Button>

          <Button
            fullWidth
            variant="contained"
            startIcon={<GoogleIcon sx={{ fontSize: 16 }} />}
            sx={{
              bgcolor: 'white',
              color: '#333',
              fontSize: '0.75rem',
              py: 0.75,
              '&:hover': { bgcolor: '#f5f5f5' },
            }}
          >
            Login with Google
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}
