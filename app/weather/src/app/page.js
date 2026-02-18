'use client';

import { useState } from 'react';
import { Cloud } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import WeatherCard from '@/components/WeatherCard';
import UnitSwitcher from '@/components/UnitSwitcher';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';
import IndianCities from '@/components/IndianCities';
import { fetchWeatherData } from '@/services/weatherService';

export default function Home() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('m');

  const handleSearch = async (searchCity = city) => {
    if (!searchCity.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchWeatherData(searchCity, unit);
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleUnitChange = async (newUnit) => {
    setUnit(newUnit);
    if (weatherData) {
      setLoading(true);
      try {
        const data = await fetchWeatherData(weatherData.location.name, newUnit);
        setWeatherData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCitySelect = (selectedCity) => {
    setCity(selectedCity);
    handleSearch(selectedCity);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2 flex items-center justify-center gap-3">
            <Cloud size={48} />
            Weather App
          </h1>
          <p className="text-white/80">Real-time weather information powered by Weatherstack</p>
        </div>

        <div className="space-y-6">
          <SearchBar 
            city={city}
            setCity={setCity}
            onSearch={() => handleSearch()}
            loading={loading}
          />

          <IndianCities onCitySelect={handleCitySelect} />

          {weatherData && !loading && (
            <UnitSwitcher currentUnit={unit} onUnitChange={handleUnitChange} />
          )}

          {loading && <LoadingSpinner />}

          {error && !loading && (
            <ErrorMessage 
              message={error}
              onRetry={() => handleSearch()}
            />
          )}

          {weatherData && !loading && !error && (
            <WeatherCard data={weatherData} unit={unit} />
          )}

          {!weatherData && !loading && !error && (
            <div className="text-center py-12">
              <p className="text-white/80 text-lg">🌤️ Enter a city name to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
