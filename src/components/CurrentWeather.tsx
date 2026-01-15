import { Box, Typography, Paper, Chip, IconButton, Tooltip } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import type { CurrentConditions, TemperatureUnit } from '../types/weather';
import { getWeatherIconUrl, formatTime } from '../utils/formatters';

interface CurrentWeatherProps {
  conditions: CurrentConditions;
  location: string;
  description: string;
  temperatureUnit: TemperatureUnit;
  convertTemperature: (temp: number) => number;
  toggleTemperatureUnit: () => void;
  onRefresh: () => void;
  isLoading?: boolean;
}

/**
 * Current weather display component
 * Shows main temperature, conditions, and feels like temperature
 */
export const CurrentWeather = ({
  conditions,
  location,
  description,
  temperatureUnit,
  convertTemperature,
  toggleTemperatureUnit,
  onRefresh,
  isLoading = false,
}: CurrentWeatherProps) => {
  const unitSymbol = temperatureUnit === 'celsius' ? '°C' : '°F';
  const currentTemp = convertTemperature(conditions.temp);
  const feelsLike = convertTemperature(conditions.feelslike);
  const weatherIcon = getWeatherIconUrl(conditions.icon);

  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: 'absolute',
          top: -50,
          right: -50,
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -30,
          left: -30,
          width: 150,
          height: 150,
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.05)',
        }}
      />

      {/* Header with location and controls */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            {location}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Tooltip title="Refresh weather data">
            <IconButton
              onClick={onRefresh}
              disabled={isLoading}
              sx={{
                color: 'white',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.3)' },
              }}
            >
              <RefreshIcon />
            </IconButton>
          </Tooltip>
          
          <Tooltip title={`Switch to ${temperatureUnit === 'celsius' ? 'Fahrenheit' : 'Celsius'}`}>
            <IconButton
              onClick={toggleTemperatureUnit}
              sx={{
                color: 'white',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.3)' },
              }}
            >
              <ThermostatIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Main temperature display */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '4rem', sm: '6rem', md: '7rem' },
              fontWeight: 200,
              lineHeight: 1,
            }}
          >
            {currentTemp}
          </Typography>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 300,
              mt: 1,
            }}
          >
            {unitSymbol}
          </Typography>
        </Box>
        
        <Box sx={{ textAlign: 'center' }}>
          <Typography sx={{ fontSize: { xs: '4rem', sm: '5rem' }, lineHeight: 1 }}>
            {weatherIcon}
          </Typography>
          <Typography variant="h6" sx={{ mt: 1, fontWeight: 500 }}>
            {conditions.conditions}
          </Typography>
        </Box>
      </Box>

      {/* Additional info chips */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        <Chip
          label={`Feels like ${feelsLike}${unitSymbol}`}
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            fontWeight: 500,
          }}
        />
        <Chip
          label={`Humidity ${conditions.humidity}%`}
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            fontWeight: 500,
          }}
        />
        <Chip
          label={`Wind ${Math.round(conditions.windspeed)} mph`}
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            fontWeight: 500,
          }}
        />
        <Chip
          label={`Sunrise ${formatTime(conditions.sunrise)}`}
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            fontWeight: 500,
          }}
        />
        <Chip
          label={`Sunset ${formatTime(conditions.sunset)}`}
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            fontWeight: 500,
          }}
        />
      </Box>

      {/* Description */}
      {description && (
        <Typography
          variant="body1"
          sx={{
            mt: 3,
            opacity: 0.9,
            fontStyle: 'italic',
          }}
        >
          {description}
        </Typography>
      )}
    </Paper>
  );
};
