import { format, parseISO } from 'date-fns';

/**
 * Check if a string looks like coordinates (e.g., "40.123,-74.456")
 */
export const isCoordinateString = (str: string): boolean => {
  // Match patterns like "40.123,-74.456" or "40.123, -74.456"
  const coordPattern = /^-?\d+\.?\d*,\s*-?\d+\.?\d*$/;
  return coordPattern.test(str.trim());
};

/**
 * Extract a readable location name from weather data
 * Falls back to timezone-based location if resolvedAddress is coordinates
 */
export const getDisplayLocation = (
  resolvedAddress: string,
  timezone: string
): string => {
  // If resolvedAddress is not coordinates, use it
  if (!isCoordinateString(resolvedAddress)) {
    return resolvedAddress;
  }

  // Try to extract location from timezone (e.g., "America/New_York" -> "New York")
  if (timezone && timezone.includes('/')) {
    const city = timezone.split('/').pop() || '';
    // Replace underscores with spaces and clean up
    return city.replace(/_/g, ' ');
  }

  // Fallback to a generic label
  return 'Current Location';
};

/**
 * Format a date string to display day name
 * @param dateString - ISO date string (e.g., "2024-01-15")
 * @returns Formatted day name (e.g., "Monday")
 */
export const formatDayName = (dateString: string): string => {
  return format(parseISO(dateString), 'EEEE');
};

/**
 * Format a date string to short day name
 * @param dateString - ISO date string
 * @returns Short day name (e.g., "Mon")
 */
export const formatShortDayName = (dateString: string): string => {
  return format(parseISO(dateString), 'EEE');
};

/**
 * Format a date string to display date
 * @param dateString - ISO date string
 * @returns Formatted date (e.g., "Jan 15")
 */
export const formatDate = (dateString: string): string => {
  return format(parseISO(dateString), 'MMM d');
};

/**
 * Format time string to 12-hour format
 * @param timeString - Time string (e.g., "14:00:00")
 * @returns Formatted time (e.g., "2 PM")
 */
export const formatTime = (timeString: string): string => {
  const [hours] = timeString.split(':');
  const hour = parseInt(hours, 10);
  const period = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour} ${period}`;
};

/**
 * Format time string to short format
 * @param timeString - Time string (e.g., "14:00:00")
 * @returns Formatted time (e.g., "2PM")
 */
export const formatTimeShort = (timeString: string): string => {
  const [hours] = timeString.split(':');
  const hour = parseInt(hours, 10);
  const period = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}${period}`;
};

/**
 * Get wind direction as compass point
 * @param degrees - Wind direction in degrees
 * @returns Compass direction (e.g., "NE", "SW")
 */
export const getWindDirection = (degrees: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 
                      'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

/**
 * Convert temperature from Fahrenheit to Celsius
 * @param fahrenheit - Temperature in Fahrenheit
 * @returns Temperature in Celsius
 */
export const fahrenheitToCelsius = (fahrenheit: number): number => {
  return Math.round((fahrenheit - 32) * 5 / 9);
};

/**
 * Convert temperature from Celsius to Fahrenheit
 * @param celsius - Temperature in Celsius
 * @returns Temperature in Fahrenheit
 */
export const celsiusToFahrenheit = (celsius: number): number => {
  return Math.round(celsius * 9 / 5 + 32);
};

/**
 * Get appropriate weather icon based on condition
 * @param icon - Weather icon code from API
 * @returns URL or path to weather icon
 */
export const getWeatherIconUrl = (icon: string): string => {
  // Using Visual Crossing's icon naming convention
  const iconMap: Record<string, string> = {
    'clear-day': '☀️',
    'clear-night': '🌙',
    'partly-cloudy-day': '⛅',
    'partly-cloudy-night': '☁️',
    'cloudy': '☁️',
    'rain': '🌧️',
    'showers-day': '🌦️',
    'showers-night': '🌧️',
    'thunder-rain': '⛈️',
    'thunder-showers-day': '⛈️',
    'thunder-showers-night': '⛈️',
    'snow': '❄️',
    'snow-showers-day': '🌨️',
    'snow-showers-night': '🌨️',
    'fog': '🌫️',
    'wind': '💨',
    'sleet': '🌨️',
    'hail': '🌨️',
  };
  
  return iconMap[icon] || '🌡️';
};

/**
 * Get UV Index description
 * @param uvIndex - UV Index value
 * @returns Description and color for UV level
 */
export const getUVIndexInfo = (uvIndex: number): { label: string; color: string } => {
  if (uvIndex <= 2) return { label: 'Low', color: '#4caf50' };
  if (uvIndex <= 5) return { label: 'Moderate', color: '#ffeb3b' };
  if (uvIndex <= 7) return { label: 'High', color: '#ff9800' };
  if (uvIndex <= 10) return { label: 'Very High', color: '#f44336' };
  return { label: 'Extreme', color: '#9c27b0' };
};

/**
 * Format visibility in miles/km
 * @param visibility - Visibility value
 * @returns Formatted visibility string
 */
export const formatVisibility = (visibility: number): string => {
  return `${visibility.toFixed(1)} mi`;
};

/**
 * Format pressure
 * @param pressure - Pressure in mb
 * @returns Formatted pressure string
 */
export const formatPressure = (pressure: number): string => {
  return `${pressure.toFixed(0)} mb`;
};
