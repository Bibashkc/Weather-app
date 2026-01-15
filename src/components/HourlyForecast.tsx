import { useRef } from 'react';
import { Box, Paper, Typography, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import type { HourlyData, TemperatureUnit } from '../types/weather';
import { formatTimeShort, getWeatherIconUrl } from '../utils/formatters';

interface HourlyForecastProps {
  hourlyData: HourlyData[];
  temperatureUnit: TemperatureUnit;
  convertTemperature: (temp: number) => number;
}

interface HourlyCardProps {
  hour: HourlyData;
  unitSymbol: string;
  convertTemperature: (temp: number) => number;
}

const HourlyCard = ({ hour, unitSymbol, convertTemperature }: HourlyCardProps) => {
  const temp = convertTemperature(hour.temp);
  const icon = getWeatherIconUrl(hour.icon);

  return (
    <Paper
      elevation={0}
      sx={{
        minWidth: 85,
        p: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1,
        backgroundColor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'default',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
        },
      }}
    >
      <Typography variant="body2" color="text.secondary" fontWeight={500}>
        {formatTimeShort(hour.datetime)}
      </Typography>
      <Typography sx={{ fontSize: '1.75rem', lineHeight: 1 }}>{icon}</Typography>
      <Typography variant="h6" fontWeight={600}>
        {temp}{unitSymbol}
      </Typography>
      {hour.precipprob > 0 && (
        <Typography variant="caption" color="info.main">
          💧 {Math.round(hour.precipprob)}%
        </Typography>
      )}
    </Paper>
  );
};

/**
 * Hourly forecast component with horizontal scrolling
 * Shows temperature and conditions for the next 24 hours
 */
export const HourlyForecast = ({
  hourlyData,
  temperatureUnit,
  convertTemperature,
}: HourlyForecastProps) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const unitSymbol = temperatureUnit === 'celsius' ? '°C' : '°F';

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  // Get current hour and next 24 hours
  const currentHour = new Date().getHours();
  const next24Hours = hourlyData.slice(currentHour, currentHour + 24);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h5" fontWeight={600}>
          Hourly Forecast
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton
            onClick={() => scroll('left')}
            size="small"
            sx={{
              backgroundColor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              '&:hover': { backgroundColor: 'action.hover' },
            }}
          >
            <ChevronLeftIcon />
          </IconButton>
          <IconButton
            onClick={() => scroll('right')}
            size="small"
            sx={{
              backgroundColor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              '&:hover': { backgroundColor: 'action.hover' },
            }}
          >
            <ChevronRightIcon />
          </IconButton>
        </Box>
      </Box>

      <Box
        ref={scrollContainerRef}
        sx={{
          display: 'flex',
          gap: 2,
          overflowX: 'auto',
          pb: 1,
          scrollbarWidth: 'thin',
          '&::-webkit-scrollbar': {
            height: 6,
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0, 0, 0, 0.2)',
            borderRadius: 3,
          },
        }}
      >
        {next24Hours.map((hour, index) => (
          <HourlyCard
            key={`${hour.datetime}-${index}`}
            hour={hour}
            unitSymbol={unitSymbol}
            convertTemperature={convertTemperature}
          />
        ))}
      </Box>
    </Box>
  );
};
