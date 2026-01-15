import { useMemo } from 'react';
import { Box, Paper, Typography, useTheme } from '@mui/material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import type { DayForecast } from '../types/weather';
import { formatShortDayName, formatDate } from '../utils/formatters';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface PrecipitationChartProps {
  forecast: DayForecast[];
}

/**
 * Precipitation probability chart component using Chart.js
 * Displays precipitation chance and amount for the forecast period
 */
export const PrecipitationChart = ({ forecast }: PrecipitationChartProps) => {
  const theme = useTheme();

  const chartData = useMemo(() => {
    const labels = forecast.map(
      (day) => `${formatShortDayName(day.datetime)}`
    );

    const precipProb = forecast.map((day) => day.precipprob);
    const precipAmount = forecast.map((day) => day.precip);

    return {
      labels,
      datasets: [
        {
          label: 'Precipitation Probability (%)',
          data: precipProb,
          backgroundColor: 'rgba(33, 150, 243, 0.7)',
          borderColor: theme.palette.info.main,
          borderWidth: 2,
          borderRadius: 6,
          yAxisID: 'probability',
        },
        {
          label: 'Precipitation Amount (in)',
          data: precipAmount,
          backgroundColor: 'rgba(0, 188, 212, 0.7)',
          borderColor: '#00bcd4',
          borderWidth: 2,
          borderRadius: 6,
          yAxisID: 'amount',
        },
      ],
    };
  }, [forecast, theme]);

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
          },
        },
        probability: {
          type: 'linear' as const,
          position: 'left' as const,
          min: 0,
          max: 100,
          grid: {
            color: 'rgba(0, 0, 0, 0.06)',
          },
          ticks: {
            font: {
              size: 11,
              family: theme.typography.fontFamily,
            },
            callback: (value: number | string) => `${value}%`,
          },
        },
        amount: {
          type: 'linear' as const,
          position: 'right' as const,
          min: 0,
          grid: {
            display: false,
          },
          ticks: {
            font: {
              size: 11,
              family: theme.typography.fontFamily,
            },
            callback: (value: number | string) => `${value}"`,
          },
        },
      },
    }),
    [forecast, theme]
  );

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
        Precipitation Forecast
      </Typography>
      <Box sx={{ height: 300, mt: 2 }}>
        <Bar data={chartData} options={options} />
      </Box>
    </Paper>
  );
};
