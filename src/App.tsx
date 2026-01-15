import { Box, Container, Grid, Typography, Link } from '@mui/material';
import {
  SearchBar,
  CurrentWeather,
  WeatherDetails,
  HourlyForecast,
  DailyForecast,
  ForecastChart,
  PrecipitationChart,
  ErrorDisplay,
  LoadingSpinner,
} from './components';
import { useWeather } from './hooks/useWeather';

/**
 * Main Weather App Component
 * Orchestrates the weather dashboard with all components
 */
function App() {
  const {
    data,
    isLoading,
    error,
    location,
    searchLocation,
    temperatureUnit,
    toggleTemperatureUnit,
    convertTemperature,
    refresh,
  } = useWeather();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: 'background.default',
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography
            variant="h3"
            component="h1"
            fontWeight={700}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1,
            }}
          >
            Weather Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Get real-time weather updates and forecasts for any location
          </Typography>
        </Box>

        {/* Search Bar */}
        <Box sx={{ mb: 4 }}>
          <SearchBar onSearch={searchLocation} isLoading={isLoading} />
        </Box>

        {/* Error State */}
        {error && !data && (
          <Box sx={{ mb: 4 }}>
            <ErrorDisplay message={error} onRetry={refresh} />
          </Box>
        )}

        {/* Loading State */}
        {isLoading && !data && <LoadingSpinner />}

        {/* Weather Content */}
        {data && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {/* Current Weather */}
            <CurrentWeather
              conditions={data.currentConditions}
              location={location}
              description={data.description}
              temperatureUnit={temperatureUnit}
              convertTemperature={convertTemperature}
              toggleTemperatureUnit={toggleTemperatureUnit}
              onRefresh={refresh}
              isLoading={isLoading}
            />

            {/* Weather Details Grid */}
            <WeatherDetails conditions={data.currentConditions} />

            {/* Hourly Forecast */}
            {data.days[0]?.hours && (
              <HourlyForecast
                hourlyData={data.days[0].hours}
                temperatureUnit={temperatureUnit}
                convertTemperature={convertTemperature}
              />
            )}

            {/* Charts and Daily Forecast Grid */}
            <Grid container spacing={4}>
              {/* Temperature Chart */}
              <Grid
                size={{
                  xs: 12,
                  lg: 8,
                }}
              >
                <ForecastChart
                  forecast={data.days.slice(0, 7)}
                  temperatureUnit={temperatureUnit}
                  convertTemperature={convertTemperature}
                />
              </Grid>

              {/* Daily Forecast */}
              <Grid
                size={{
                  xs: 12,
                  lg: 4,
                }}
              >
                <DailyForecast
                  forecast={data.days}
                  temperatureUnit={temperatureUnit}
                  convertTemperature={convertTemperature}
                />
              </Grid>
            </Grid>

            {/* Precipitation Chart */}
            <PrecipitationChart forecast={data.days.slice(0, 7)} />
          </Box>
        )}

        {/* Footer */}
        <Box
          component="footer"
          sx={{
            mt: 6,
            pt: 3,
            borderTop: '1px solid',
            borderColor: 'divider',
            textAlign: 'center',
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Weather data provided by{' '}
            <Link
              href="https://www.visualcrossing.com"
              target="_blank"
              rel="noopener noreferrer"
              color="primary"
            >
              Visual Crossing
            </Link>
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Built with React, Material UI, and Chart.js
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default App;