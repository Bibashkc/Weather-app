import { Box, Paper, Typography, Grid } from '@mui/material';
import type { DayForecast, TemperatureUnit } from '../types/weather';
import {
  formatDayName,
  formatDate,
  getWeatherIconUrl,
} from '../utils/formatters';

interface DailyForecastProps {
  forecast: DayForecast[];
  temperatureUnit: TemperatureUnit;
  convertTemperature: (temp: number) => number;
}

interface DayCardProps {
  day: DayForecast;
  isToday: boolean;
  unitSymbol: string;
  convertTemperature: (temp: number) => number;
}

const DayCard = ({ day, isToday, unitSymbol, convertTemperature }: DayCardProps) => {
  const highTemp = convertTemperature(day.tempmax);
  const lowTemp = convertTemperature(day.tempmin);
  const icon = getWeatherIconUrl(day.icon);

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 1.5, sm: 2.5 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1,
        backgroundColor: isToday ? 'primary.main' : 'background.paper',
        color: isToday ? 'primary.contrastText' : 'text.primary',
        border: '1px solid',
        borderColor: isToday ? 'primary.main' : 'divider',
        transition: 'transform 0.2s, box-shadow 0.2s',
        overflow: 'hidden',
        '&:hover': {
          transform: 'translateX(4px)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
        },
      }}
    >
      {/* Day info */}
      <Box sx={{ minWidth: { xs: 70, sm: 100 }, flexShrink: 0 }}>
        <Typography variant="subtitle1" fontWeight={600} noWrap>
          {isToday ? 'Today' : formatDayName(day.datetime)}
        </Typography>
        <Typography
          variant="body2"
          sx={{ opacity: isToday ? 0.9 : 0.7 }}
          noWrap
        >
          {formatDate(day.datetime)}
        </Typography>
      </Box>

      {/* Weather icon and condition */}
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 1, 
        flex: 1, 
        justifyContent: 'center',
        minWidth: 0,
        overflow: 'hidden',
      }}>
        <Typography sx={{ fontSize: '1.75rem', lineHeight: 1, flexShrink: 0 }}>{icon}</Typography>
        <Typography
          variant="body2"
          sx={{
            display: { xs: 'none', sm: 'block' },
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {day.conditions}
        </Typography>
      </Box>

      {/* Precipitation */}
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 0.5, 
        flexShrink: 0,
      }}>
        <Typography variant="body2" sx={{ opacity: 0.8, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
          💧{Math.round(day.precipprob)}%
        </Typography>
      </Box>

      {/* Temperature range */}
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: { xs: 1, sm: 2 }, 
        flexShrink: 0,
        justifyContent: 'flex-end',
      }}>
        <Typography 
          variant="h6" 
          fontWeight={700} 
          color={isToday ? 'inherit' : 'error.main'}
          sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}
        >
          {highTemp}{unitSymbol}
        </Typography>
        <Typography
          variant="body1"
          sx={{ 
            opacity: isToday ? 0.8 : 0.6,
            fontSize: { xs: '0.875rem', sm: '1rem' },
          }}
        >
          {lowTemp}{unitSymbol}
        </Typography>
      </Box>
    </Paper>
  );
};

/**
 * Daily forecast component showing 7-day weather outlook
 * Displays day name, conditions, precipitation chance, and temperature range
 */
export const DailyForecast = ({
  forecast,
  temperatureUnit,
  convertTemperature,
}: DailyForecastProps) => {
  const unitSymbol = temperatureUnit === 'celsius' ? '°C' : '°F';

  return (
    <Box>
      <Typography variant="h5" fontWeight={600} gutterBottom sx={{ mb: 3 }}>
        7-Day Forecast
      </Typography>
      <Grid container spacing={1.5}>
        {forecast.slice(0, 7).map((day, index) => (
          <Grid size={{ xs: 12 }} key={day.datetime}>
            <DayCard
              day={day}
              isToday={index === 0}
              unitSymbol={unitSymbol}
              convertTemperature={convertTemperature}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
