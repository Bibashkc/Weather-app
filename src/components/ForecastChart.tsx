import { useMemo } from 'react';
import { Box, Paper, Typography, useTheme } from '@mui/material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import type { DayForecast, TemperatureUnit } from '../types/weather';
import { formatShortDayName, formatDate } from '../utils/formatters';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ForecastChartProps {
  forecast: DayForecast[];
  temperatureUnit: TemperatureUnit;
  convertTemperature: (temp: number) => number;
  chartType?: 'line' | 'bar';
}

/**
 * Temperature forecast chart component using Chart.js
 * Displays high/low temperatures for the forecast period
 */
export const ForecastChart = ({
  forecast,
  temperatureUnit,
  convertTemperature,
  chartType = 'line',
}: ForecastChartProps) => {
  const theme = useTheme();
  const unitSymbol = temperatureUnit === 'celsius' ? '°C' : '°F';

  const chartData = useMemo(() => {
    const labels = forecast.map(
      (day) => `${formatShortDayName(day.datetime)}\n${formatDate(day.datetime)}`
    );

    const highTemps = forecast.map((day) => convertTemperature(day.tempmax));
    const lowTemps = forecast.map((day) => convertTemperature(day.tempmin));

    return {
      labels,
      datasets: [
        {
          label: `High (${unitSymbol})`,
          data: highTemps,
          borderColor: theme.palette.error.main,
          backgroundColor: chartType === 'line' 
            ? 'rgba(244, 67, 54, 0.1)' 
            : 'rgba(244, 67, 54, 0.7)',
          fill: chartType === 'line',
          tension: 0.4,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointBackgroundColor: theme.palette.error.main,
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
        },
        {
          label: `Low (${unitSymbol})`,
          data: lowTemps,
          borderColor: theme.palette.info.main,
          backgroundColor: chartType === 'line' 
            ? 'rgba(33, 150, 243, 0.1)' 
            : 'rgba(33, 150, 243, 0.7)',
          fill: chartType === 'line',
          tension: 0.4,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointBackgroundColor: theme.palette.info.main,
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
        },
      ],
    };
  }, [forecast, convertTemperature, unitSymbol, theme, chartType]);

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index' as const,
        intersect: false,
      },
      plugins: {
        legend: {
          position: 'top' as const,
          labels: {
            usePointStyle: true,
            padding: 20,
            font: {
              size: 12,
              family: theme.typography.fontFamily,
            },
          },
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: 12,
          titleFont: {
            size: 14,
            family: theme.typography.fontFamily,
          },
          bodyFont: {
            size: 13,
            family: theme.typography.fontFamily,
          },
          cornerRadius: 8,
          callbacks: {
            title: (items: { dataIndex: number }[]) => {
              const day = forecast[items[0].dataIndex];
              return `${formatShortDayName(day.datetime)}, ${formatDate(day.datetime)}`;
            },
            afterBody: (items: { dataIndex: number }[]) => {
              const day = forecast[items[0].dataIndex];
              return [
                '',
                `${day.conditions}`,
                `Precipitation: ${day.precipprob}%`,
                `Humidity: ${day.humidity}%`,
              ];
            },
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
          ticks: {
            font: {
              size: 11,
              family: theme.typography.fontFamily,
            },
            maxRotation: 0,
          },
        },
        y: {
          grid: {
            color: 'rgba(0, 0, 0, 0.06)',
          },
          ticks: {
            font: {
              size: 11,
              family: theme.typography.fontFamily,
            },
            callback: (value: number | string) => `${value}${unitSymbol}`,
          },
        },
      },
    }),
    [forecast, theme, unitSymbol]
  );

  const ChartComponent = chartType === 'bar' ? Bar : Line;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Typography variant="h5" fontWeight={600} gutterBottom>
        7-Day Temperature Forecast
      </Typography>
      <Box sx={{ height: 350, mt: 2 }}>
        <ChartComponent data={chartData} options={options} />
      </Box>
    </Paper>
  );
};
