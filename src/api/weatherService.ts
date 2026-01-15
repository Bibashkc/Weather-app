import axios, { AxiosError } from 'axios';
import type { WeatherData } from '../types/weather';

// Visual Crossing Weather API configuration
const BASE_URL = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';

// NOTE: In production, this should be stored in environment variables
// For this exercise, we'll use a demo key approach
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || '';

console.log('API_KEY', API_KEY);

interface WeatherApiParams {
  location: string;
  unitGroup?: 'us' | 'metric' | 'uk';
  include?: string;
  iconSet?: 'icons1' | 'icons2';
}

/**
 * Fetch weather data from Visual Crossing API
 * @param params - API request parameters
 * @returns Weather data for the specified location
 */
export const fetchWeatherData = async ({
  location,
  unitGroup = 'us',
  include = 'days,hours,current,alerts',
  iconSet = 'icons2',
}: WeatherApiParams): Promise<WeatherData> => {
  if (!API_KEY) {
    throw new Error(
      'Weather API key is not configured. Please add VITE_WEATHER_API_KEY to your environment variables.'
    );
  }

  try {
    const encodedLocation = encodeURIComponent(location);
    const url = `${BASE_URL}/${encodedLocation}`;
    
    const response = await axios.get<WeatherData>(url, {
      params: {
        key: API_KEY,
        unitGroup,
        include,
        iconSet,
        contentType: 'json',
      },
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<{ message?: string }>;
      
      if (axiosError.response) {
        const status = axiosError.response.status;
        
        switch (status) {
          case 400:
            throw new Error('Invalid location. Please check the city name and try again.');
          case 401:
            throw new Error('Invalid API key. Please check your configuration.');
          case 404:
            throw new Error('Location not found. Please try a different city.');
          case 429:
            throw new Error('Too many requests. Please wait a moment and try again.');
          default:
            throw new Error(
              axiosError.response.data?.message || 
              'An error occurred while fetching weather data.'
            );
        }
      }
      
      if (axiosError.request) {
        throw new Error('Unable to reach the weather service. Please check your internet connection.');
      }
    }
    
    throw new Error('An unexpected error occurred. Please try again.');
  }
};

/**
 * Fetch weather data for multiple locations
 * @param locations - Array of location strings
 * @returns Array of weather data for each location
 */
export const fetchMultipleLocations = async (
  locations: string[]
): Promise<(WeatherData | Error)[]> => {
  const promises = locations.map(async (location) => {
    try {
      return await fetchWeatherData({ location });
    } catch (error) {
      return error instanceof Error ? error : new Error('Unknown error');
    }
  });

  return Promise.all(promises);
};

/**
 * Validate a location by attempting to fetch its weather data
 * @param location - Location string to validate
 * @returns True if location is valid
 */
export const validateLocation = async (location: string): Promise<boolean> => {
  try {
    await fetchWeatherData({ location });
    return true;
  } catch {
    return false;
  }
};
