import { Box, Button, Card, CardMedia, Typography } from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import AspectRatioIcon from '@mui/icons-material/AspectRatio'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'

import { dashboardAdSpaces } from '../../../mock/pages/dashboard'
import { useAdSpacesTableStyles } from './AdSpacesTable.styles.ts'
import { useThemeMode } from '../../../theme/ThemeModeContext'

export default function AdSpacesTable() {
  const classes = useAdSpacesTableStyles()
  const { mode } = useThemeMode()

  return (
    <Card 
      className={classes.card}
      sx={{
        background: mode === 'dark'
          ? 'linear-gradient(135deg, rgba(50, 50, 50, 0.55) 0%, rgba(35, 35, 35, 0.70) 45%, rgba(20, 20, 20, 0.88) 100%)'
          : '#ffffff',
        backdropFilter: mode === 'dark' ? 'blur(22px)' : 'none',
        border: mode === 'dark' ? '1px solid rgba(255,255,255,0.14)' : '1px solid #e2e8f0',
        boxShadow: mode === 'dark' ? '0 14px 70px rgba(0,0,0,0.55)' : '0 1px 3px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Box 
        className={classes.headerRow}
        sx={{
          borderBottom: mode === 'dark' ? '1px solid rgba(255,255,255,0.10)' : '1px solid #e2e8f0',
        }}
      >
        <Box className={classes.headerCellPrimary}>
          <Typography className={classes.headerLabel} sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.75)' : '#475569' }}>
            Ad Space
          </Typography>
          <KeyboardArrowDownIcon sx={{ fontSize: 16, opacity: 0.7, color: mode === 'dark' ? '#fff' : '#64748b' }} />
        </Box>
        <Box className={classes.headerCell}>
          <Typography className={classes.headerLabel} sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.75)' : '#475569' }}>
            Price per Week
          </Typography>
          <KeyboardArrowDownIcon sx={{ fontSize: 16, opacity: 0.7, color: mode === 'dark' ? '#fff' : '#64748b' }} />
        </Box>
        <Box className={classes.headerCell}>
          <Typography className={classes.headerLabel} sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.75)' : '#475569' }}>
            Available
          </Typography>
          <KeyboardArrowDownIcon sx={{ fontSize: 16, opacity: 0.7, color: mode === 'dark' ? '#fff' : '#64748b' }} />
        </Box>
        <Box className={classes.headerCell}>
          <Typography className={classes.headerLabel} sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.75)' : '#475569' }}>
            Inquiries
          </Typography>
          <KeyboardArrowDownIcon sx={{ fontSize: 16, opacity: 0.7, color: mode === 'dark' ? '#fff' : '#64748b' }} />
        </Box>
        <Box className={classes.headerCell}>
          <Typography className={classes.headerLabel} sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.75)' : '#475569' }}>
            Total Earnings
          </Typography>
          <KeyboardArrowDownIcon sx={{ fontSize: 16, opacity: 0.7, color: mode === 'dark' ? '#fff' : '#64748b' }} />
        </Box>
        <Box />
      </Box>

      {dashboardAdSpaces.map((space) => (
        <Box 
          key={space.id} 
          className={classes.row}
          sx={{
            borderBottom: mode === 'dark' ? '1px solid rgba(255,255,255,0.08)' : '1px solid #f1f5f9',
            '&:hover': {
              backgroundColor: mode === 'dark' ? 'rgba(59, 130, 246, 0.05)' : '#f8fafc',
              borderBottom: mode === 'dark' ? '1px solid rgba(59, 130, 246, 0.15)' : '1px solid #e2e8f0',
            },
          }}
        >
          <Box className={classes.cellAdSpace}>
            <CardMedia 
              component="img" 
              image={space.image} 
              alt={space.title} 
              className={classes.image}
              sx={{
                border: mode === 'dark' ? '1px solid rgba(255,255,255,0.12)' : '1px solid #e2e8f0',
                '&:hover': {
                  border: mode === 'dark' ? '1px solid rgba(59, 130, 246, 0.35)' : '1px solid #3b82f6',
                  boxShadow: mode === 'dark' ? '0 8px 24px rgba(0,0,0,0.4)' : '0 4px 12px rgba(59, 130, 246, 0.3)',
                },
              }}
            />
            <Box className={classes.textWrapper}>
              <Typography className={classes.title} noWrap sx={{ color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                {space.title}
              </Typography>
              <Box className={classes.metaRow}>
                <Box className={classes.metaItem}>
                  <LocationOnIcon sx={{ fontSize: 14, color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b' }} />
                  <Typography className={classes.metaText} noWrap sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.65)' : '#64748b' }}>
                    {space.location}
                  </Typography>
                </Box>
                <Box className={classes.metaItem}>
                  <AspectRatioIcon sx={{ fontSize: 14, color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b' }} />
                  <Typography className={classes.metaText} sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.65)' : '#64748b' }}>
                    {space.size}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box className={classes.priceCell}>
            <Typography 
              className={classes.priceValue}
              sx={{
                background: mode === 'dark'
                  ? 'linear-gradient(135deg, #fde68a 0%, #fbbf24 100%)'
                  : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {space.price}
            </Typography>
            <Typography className={classes.pricePeriod} sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b' }}>
              {space.period}
            </Typography>
          </Box>

          <Box className={classes.centerCell}>
            <Typography className={classes.valueText} sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.85)' : '#1e293b' }}>
              {space.available}
            </Typography>
            <KeyboardArrowDownIcon sx={{ fontSize: 18, color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b' }} />
          </Box>

          <Box className={classes.inquiriesCell}>
            <Typography className={classes.valueText} sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.85)' : '#1e293b' }}>
              {space.inquiries || '—'}
            </Typography>
            <Box className={classes.inquiriesBars}>
              {Array.from({ length: 6 }).map((_, i) => (
                <Box
                  key={i}
                  className={classes.inquiriesBar}
                  sx={{
                    height: (i % 3) * 4 + 6,
                    bgcolor:
                      space.inquiries > 0
                        ? i < 4
                          ? mode === 'dark' ? 'rgba(34, 197, 94, 0.65)' : '#10b981'
                          : mode === 'dark' ? 'rgba(34, 197, 94, 0.25)' : '#6ee7b7'
                        : mode === 'dark' ? 'rgba(255,255,255,0.18)' : '#e2e8f0',
                  }}
                />
              ))}
            </Box>
          </Box>

          <Typography className={classes.totalEarnings} sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.9)' : '#1e293b' }}>
            {space.totalEarnings}
          </Typography>

          <Box className={classes.actionCell}>
            <Button 
              size="small" 
              variant="outlined" 
              className={classes.iconButton}
              sx={{
                background: mode === 'dark'
                  ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.55) 0%, rgba(37, 99, 235, 0.35) 100%)'
                  : 'transparent',
                border: mode === 'dark' ? '1px solid rgba(59, 130, 246, 0.65)' : '1px solid #cbd5e1',
                boxShadow: mode === 'dark' ? '0 4px 12px rgba(59, 130, 246, 0.25)' : 'none',
                '&:hover': {
                  background: mode === 'dark'
                    ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.70) 0%, rgba(37, 99, 235, 0.50) 100%)'
                    : '#f1f5f9',
                  border: mode === 'dark' ? '1px solid rgba(59, 130, 246, 0.85)' : '1px solid #94a3b8',
                  boxShadow: mode === 'dark' ? '0 6px 20px rgba(59, 130, 246, 0.4)' : '0 2px 8px rgba(0, 0, 0, 0.1)',
                },
              }}
            >
              <EditOutlinedIcon sx={{ fontSize: 18, color: mode === 'dark' ? '#ffffff' : '#3b82f6' }} />
            </Button>
            <Button 
              size="small" 
              variant="outlined" 
              className={classes.iconButton}
              sx={{
                background: mode === 'dark'
                  ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.55) 0%, rgba(37, 99, 235, 0.35) 100%)'
                  : 'transparent',
                border: mode === 'dark' ? '1px solid rgba(59, 130, 246, 0.65)' : '1px solid #cbd5e1',
                boxShadow: mode === 'dark' ? '0 4px 12px rgba(59, 130, 246, 0.25)' : 'none',
                '&:hover': {
                  background: mode === 'dark'
                    ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.70) 0%, rgba(37, 99, 235, 0.50) 100%)'
                    : '#fef2f2',
                  border: mode === 'dark' ? '1px solid rgba(59, 130, 246, 0.85)' : '1px solid #fca5a5',
                  boxShadow: mode === 'dark' ? '0 6px 20px rgba(59, 130, 246, 0.4)' : '0 2px 8px rgba(239, 68, 68, 0.2)',
                },
              }}
            >
              <DeleteOutlineIcon sx={{ fontSize: 18, color: mode === 'dark' ? '#ffffff' : '#ef4444' }} />
            </Button>
          </Box>
        </Box>
      ))}
    </Card>
  )
}
