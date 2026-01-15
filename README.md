# Weather Dashboard

A modern, responsive weather dashboard built with React, TypeScript, Material UI, and Chart.js. Get real-time weather updates and forecasts for any location worldwide.

![Weather Dashboard](./screenshot.png)

## Features

- 🌡️ **Current Weather Display** - Temperature, conditions, humidity, wind speed, and more
- 📊 **Interactive Charts** - Temperature and precipitation forecasts using Chart.js
- 🕐 **Hourly Forecast** - 24-hour weather outlook with horizontal scrolling
- 📅 **7-Day Forecast** - Weekly weather predictions with high/low temperatures
- 🌍 **Location Search** - Search for any city or use geolocation
- 🔄 **Unit Conversion** - Toggle between Celsius and Fahrenheit
- 💾 **Persistent Settings** - Remembers your last location and preferred units
- 📱 **Responsive Design** - Works beautifully on desktop, tablet, and mobile

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Material UI (MUI)** - Component library and styling
- **Chart.js** - Data visualization
- **Axios** - HTTP client
- **date-fns** - Date formatting utilities

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd weather-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Get your API key:
   - Visit [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api)
   - Sign up for a free account
   - Copy your API key

4. Create environment file:
   ```bash
   cp .env.example .env
   ```

5. Add your API key to `.env`:
   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

6. Start the development server:
   ```bash
   npm run dev
   ```

7. Open [http://localhost:5173](http://localhost:5173) in your browser

## Project Structure

```
src/
├── api/
│   └── weatherService.ts     # API integration with Visual Crossing
├── components/
│   ├── CurrentWeather.tsx    # Main weather display
│   ├── DailyForecast.tsx     # 7-day forecast list
│   ├── ErrorDisplay.tsx      # Error state component
│   ├── ForecastChart.tsx     # Temperature chart
│   ├── HourlyForecast.tsx    # 24-hour forecast
│   ├── LoadingSpinner.tsx    # Loading state
│   ├── PrecipitationChart.tsx# Precipitation chart
│   ├── SearchBar.tsx         # Location search input
│   ├── WeatherDetails.tsx    # Weather metrics grid
│   └── index.ts              # Barrel exports
├── hooks/
│   └── useWeather.ts         # Weather data management hook
├── theme/
│   └── index.ts              # MUI theme configuration
├── types/
│   └── weather.ts            # TypeScript interfaces
├── utils/
│   └── formatters.ts         # Date/temperature formatters
├── App.tsx                   # Main application component
├── main.tsx                  # Application entry point
└── index.css                 # Global styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Usage

This app uses the [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api). The free tier includes:
- 1,000 daily API calls
- 15-day forecast
- Historical weather data

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for learning and development.

## Acknowledgments

- Weather data by [Visual Crossing](https://www.visualcrossing.com)
- Icons from [Material Icons](https://mui.com/material-ui/material-icons/)
- Built with [Vite](https://vitejs.dev) and [React](https://react.dev)
