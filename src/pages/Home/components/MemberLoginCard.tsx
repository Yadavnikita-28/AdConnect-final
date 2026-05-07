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

import { useMemberLoginCardStyles } from './MemberLoginCard.styles.ts'

type MemberLoginCardProps = {
  onLogin?: () => void
}

export default function MemberLoginCard({ onLogin }: MemberLoginCardProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onLogin?.()
  }

  const classes = useMemberLoginCardStyles()

  return (
    <Card
      component="aside"
      className={classes.root}
    >
      <CardContent className={classes.content}>
        <Typography variant="h3" component="h3" sx={{ mb: 1.5, fontSize: '1.125rem' }}>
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
              control={<Checkbox size="small" sx={{ color: 'rgba(255,255,255,0.3)' }} />}
              label={<Typography variant="body2" sx={{ fontSize: '0.75rem' }}>Remember Me</Typography>}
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
              sx={{ color: '#aaa', fontSize: '0.75rem', textTransform: 'none', mb: 0.5, display: 'block' }}
            >
              Forgot Password?
            </Button>
            <Typography variant="body2" sx={{ color: '#aaa', fontSize: '0.75rem' }}>
              Don't have an account?{' '}
              <Link to="/register" style={{ color: 'white', textDecoration: 'underline' }}>
                Sign Up
              </Link>
            </Typography>
          </Box>

          <Divider sx={{ my: 1.5 }}>
            <Typography variant="caption" sx={{ color: '#666', fontSize: '0.625rem' }}>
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
