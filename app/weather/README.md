# Weather Application

A modern, production-ready Weather Application built with Next.js and React, powered by Weatherstack API.

## Features

- 🔍 Search weather by city name
- 🌡️ Display temperature, humidity, wind speed, pressure, visibility
- 🔄 Switch between Metric (°C), Fahrenheit (°F), and Scientific (K) units
- 🇮🇳 Quick selector for 20 major Indian cities
- 💫 Beautiful glassmorphism UI with gradient background
- ⚡ Real-time weather data
- 📱 Fully responsive design
- ⚠️ Comprehensive error handling

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Weatherstack API Key

1. Visit [https://weatherstack.com/](https://weatherstack.com/)
2. Sign up for a free account
3. Copy your API Access Key from the dashboard

### 3. Configure Environment Variables

Open `.env.local` and replace the placeholder with your actual API key:

```env
NEXT_PUBLIC_WEATHER_API_KEY=your_actual_api_key_here
```

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Search by City**: Type a city name and press Enter or click the search button
2. **Quick Select**: Click any city from the Indian Cities quick selector
3. **Change Units**: Toggle between Metric, Fahrenheit, and Scientific units
4. **View Details**: See temperature, humidity, wind, pressure, visibility, and more

## Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 16.1.6
- **UI Library**: React 19.2.3
- **Styling**: Tailwind CSS v4
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **API**: Weatherstack

## Project Structure

```
src/
├── app/
│   ├── page.js              # Main application
│   ├── layout.js            # Root layout
│   └── globals.css          # Global styles
├── components/
│   ├── SearchBar.jsx        # Search input
│   ├── WeatherCard.jsx      # Weather display
│   ├── UnitSwitcher.jsx     # Unit toggle
│   ├── LoadingSpinner.jsx   # Loading state
│   ├── ErrorMessage.jsx     # Error display
│   └── IndianCities.jsx     # City quick selector
└── services/
    └── weatherService.js    # API integration
```

## Troubleshooting

### API Key Issues
- Ensure your API key is correctly set in `.env.local`
- Restart the dev server after changing environment variables

### City Not Found
- Check spelling of city name
- Use the Indian Cities quick selector for accurate names

### Network Errors
- Check your internet connection
- Verify Weatherstack API is accessible

## License

MIT
