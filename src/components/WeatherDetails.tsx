import { Box, Paper, Typography, Grid } from '@mui/material';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import AirIcon from '@mui/icons-material/Air';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CompressIcon from '@mui/icons-material/Compress';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import CloudIcon from '@mui/icons-material/Cloud';
import type { CurrentConditions } from '../types/weather';
import {
  getWindDirection,
  getUVIndexInfo,
  formatVisibility,
  formatPressure,
} from '../utils/formatters';

interface WeatherDetailsProps {
  conditions: CurrentConditions;
}

interface DetailCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  subValue?: string;
  color?: string;
}

const DetailCard = ({ icon, label, value, subValue, color }: DetailCardProps) => (
  <Paper
    elevation={0}
    sx={{
      p: 2.5,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      backgroundColor: 'background.paper',
      border: '1px solid',
      borderColor: 'divider',
      height: '100%',
      transition: 'transform 0.2s, box-shadow 0.2s',
      '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
      },
    }}
  >
    <Box
      sx={{
        color: color || 'primary.main',
        mb: 1,
        '& .MuiSvgIcon-root': {
          fontSize: 32,
        },
      }}
    >
      {icon}
    </Box>
    <Typography variant="body2" color="text.secondary" gutterBottom>
      {label}
    </Typography>
    <Typography variant="h5" fontWeight={600}>
      {value}
    </Typography>
    {subValue && (
      <Typography variant="body2" color="text.secondary">
        {subValue}
      </Typography>
    )}
  </Paper>
);

/**
 * Weather details component showing additional weather metrics
 * Displays humidity, wind, visibility, pressure, UV index, and cloud cover
 */
export const WeatherDetails = ({ conditions }: WeatherDetailsProps) => {
  const uvInfo = getUVIndexInfo(conditions.uvindex);
  const windDirection = getWindDirection(conditions.winddir);

  const details = [
    {
      icon: <WaterDropIcon />,
      label: 'Humidity',
      value: `${conditions.humidity}%`,
      subValue: `Dew Point: ${Math.round(conditions.dew)}°`,
      color: '#2196f3',
    },
    {
      icon: <AirIcon />,
      label: 'Wind',
      value: `${Math.round(conditions.windspeed)} mph`,
      subValue: `Gusts: ${Math.round(conditions.windgust)} mph ${windDirection}`,
      color: '#00bcd4',
    },
    {
      icon: <VisibilityIcon />,
      label: 'Visibility',
      value: formatVisibility(conditions.visibility),
      color: '#9c27b0',
    },
    {
      icon: <CompressIcon />,
      label: 'Pressure',
      value: formatPressure(conditions.pressure),
      color: '#607d8b',
    },
    {
      icon: <WbSunnyIcon />,
      label: 'UV Index',
      value: conditions.uvindex.toString(),
      subValue: uvInfo.label,
      color: uvInfo.color,
    },
    {
      icon: <CloudIcon />,
      label: 'Cloud Cover',
      value: `${Math.round(conditions.cloudcover)}%`,
      color: '#78909c',
    },
  ];

  return (
    <Box>
      <Typography variant="h5" fontWeight={600} gutterBottom sx={{ mb: 3 }}>
        Weather Details
      </Typography>
      <Grid container spacing={2}>
        {details.map((detail) => (
          <Grid
            key={detail.label}
            size={{
              xs: 6,
              sm: 4,
              md: 2,
            }}
          >
            <DetailCard {...detail} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
