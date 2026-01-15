import { Paper, Typography, Button } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import RefreshIcon from '@mui/icons-material/Refresh';

interface ErrorDisplayProps {
  message: string;
  onRetry?: () => void;
}

/**
 * Error display component for showing error states
 * Provides retry functionality and helpful error messaging
 */
export const ErrorDisplay = ({ message, onRetry }: ErrorDisplayProps) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        textAlign: 'center',
        backgroundColor: 'error.light',
        border: '1px solid',
        borderColor: 'error.main',
        color: 'error.dark',
      }}
    >
      <ErrorOutlineIcon sx={{ fontSize: 64, mb: 2, opacity: 0.8 }} />
      <Typography variant="h5" fontWeight={600} gutterBottom>
        Oops! Something went wrong
      </Typography>
      <Typography variant="body1" sx={{ mb: 3, opacity: 0.9 }}>
        {message}
      </Typography>
      {onRetry && (
        <Button
          variant="contained"
          color="error"
          startIcon={<RefreshIcon />}
          onClick={onRetry}
          sx={{
            backgroundColor: 'error.dark',
            '&:hover': {
              backgroundColor: 'error.main',
            },
          }}
        >
          Try Again
        </Button>
      )}
    </Paper>
  );
};
