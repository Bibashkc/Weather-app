import { useState, useRef, type FormEvent, type KeyboardEvent } from 'react';
import {
  Box,
  TextField,
  IconButton,
  InputAdornment,
  Paper,
  Tooltip,
  CircularProgress,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MyLocationIcon from '@mui/icons-material/MyLocation';

interface SearchBarProps {
  onSearch: (location: string) => Promise<string | undefined>;
  isLoading?: boolean;
  placeholder?: string;
}

/**
 * Search bar component for entering city/location
 * Supports Enter key submission and geolocation
 */
export const SearchBar = ({
  onSearch,
  isLoading = false,
  placeholder = 'Search for a city...',
}: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [isGeolocating, setIsGeolocating] = useState(false);
  const isGeolocatingRef = useRef(false);

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
    const trimmedQuery = query.trim();
    if (trimmedQuery) {
      await onSearch(trimmedQuery);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const handleGeolocation = async () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    setIsGeolocating(true);
    isGeolocatingRef.current = true;
    setQuery(''); // Clear the search bar

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const locationString = `${latitude},${longitude}`;
        const resolvedLocation = await onSearch(locationString);
        
        // Update query with resolved location name
        if (isGeolocatingRef.current && resolvedLocation) {
          setQuery(resolvedLocation);
        }
        setIsGeolocating(false);
        isGeolocatingRef.current = false;
      },
      (error) => {
        console.error('Geolocation error:', error);
        alert('Unable to retrieve your location. Please enter a city manually.');
        setIsGeolocating(false);
        isGeolocatingRef.current = false;
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes cache
      }
    );
  };

  const isSearching = isLoading || isGeolocating;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 1,
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        maxWidth: 600,
        mx: 'auto',
        backgroundColor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 3,
      }}
    >
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flex: 1 }}>
        <TextField
          fullWidth
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={isSearching}
          variant="standard"
          InputProps={{
            disableUnderline: true,
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'text.secondary', ml: 1 }} />
              </InputAdornment>
            ),
            endAdornment: isSearching && (
              <InputAdornment position="end">
                <CircularProgress size={20} />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiInputBase-input': {
              py: 1,
              px: 1,
            },
          }}
        />
      </Box>
      
      <Tooltip title="Use my location">
        <IconButton
          onClick={handleGeolocation}
          disabled={isSearching}
          sx={{
            ml: 1,
            color: 'primary.main',
            '&:hover': {
              backgroundColor: 'primary.light',
              color: 'primary.contrastText',
            },
          }}
        >
          <MyLocationIcon />
        </IconButton>
      </Tooltip>
    </Paper>
  );
};
