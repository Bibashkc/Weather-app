import { useState, useCallback } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchWeatherData } from '../api/weatherService';
import type { TemperatureUnit } from '../types/weather';
import { fahrenheitToCelsius, getDisplayLocation } from '../utils/formatters';

const STORAGE_KEY_LOCATION = 'weather-app-last-location';
const STORAGE_KEY_UNIT = 'weather-app-temperature-unit';
const DEFAULT_LOCATION = 'New York, NY';

/**
 * Custom hook for managing weather data and state using React Query
 * Handles fetching, caching, temperature unit conversion, and error states
 */
export const useWeather = () => {
  const queryClient = useQueryClient();
  
  const [location, setLocation] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEY_LOCATION) || DEFAULT_LOCATION;
  });
  
  const [temperatureUnit, setTemperatureUnit] = useState<TemperatureUnit>(() => {
    const stored = localStorage.getItem(STORAGE_KEY_UNIT);
    return (stored as TemperatureUnit) || 'fahrenheit';
  });

  // React Query for fetching weather data
  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['weather', location],
    queryFn: async () => {
      const weatherData = await fetchWeatherData({ location });
      return weatherData;
    },
    enabled: !!location,
  });

  // Get display-friendly location name
  const displayLocation = data 
    ? getDisplayLocation(data.resolvedAddress || location, data.timezone)
    : location;

  /**
   * Search for weather in a new location
   * @returns The resolved address/location name if successful
   */
  const searchLocation = useCallback(async (newLocation: string): Promise<string | undefined> => {
    if (!newLocation.trim()) {
      return undefined;
    }

    try {
      // Prefetch the new location data
      const weatherData = await queryClient.fetchQuery({
        queryKey: ['weather', newLocation],
        queryFn: () => fetchWeatherData({ location: newLocation }),
      });

      // Get display-friendly location name
      const resolvedLocation = getDisplayLocation(
        weatherData.resolvedAddress || newLocation,
        weatherData.timezone
      );

      // Update the current location
      setLocation(newLocation);
      localStorage.setItem(STORAGE_KEY_LOCATION, resolvedLocation);
      
      return resolvedLocation;
    } catch {
      return undefined;
    }
  }, [queryClient]);

  /**
   * Refresh current location's weather data
   */
  const refresh = useCallback(async () => {
    await refetch();
  }, [refetch]);

  /**
   * Toggle between Celsius and Fahrenheit
   */
  const toggleTemperatureUnit = useCallback(() => {
    setTemperatureUnit((prev) => {
      const newUnit = prev === 'celsius' ? 'fahrenheit' : 'celsius';
      localStorage.setItem(STORAGE_KEY_UNIT, newUnit);
      return newUnit;
    });
  }, []);

  /**
   * Convert temperature based on current unit setting
   * API returns Fahrenheit by default with unitGroup='us'
   */
  const convertTemperature = useCallback(
    (temp: number): number => {
      if (temperatureUnit === 'celsius') {
        return fahrenheitToCelsius(temp);
      }
      return Math.round(temp);
    },
    [temperatureUnit]
  );

  return {
    data,
    isLoading,
    error: error instanceof Error ? error.message : error ? 'Failed to fetch weather data' : null,
    location: displayLocation,
    searchLocation,
    temperatureUnit,
    toggleTemperatureUnit,
    convertTemperature,
    refresh,
  };
};
