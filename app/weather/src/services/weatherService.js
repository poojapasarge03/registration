import axios from 'axios';

const BASE_URL = 'http://api.weatherstack.com/current';
const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

export const fetchWeatherData = async (city, units = 'm') => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        access_key: API_KEY,
        query: city,
        units: units
      }
    });

    if (response.data.error) {
      const errorInfo = response.data.error;
      console.error('Weatherstack API error:', errorInfo);
      
      if (errorInfo.code === 615 || errorInfo.type === 'request_failed') {
        throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
      }
      if (errorInfo.code === 101 || errorInfo.type === 'missing_access_key') {
        throw new Error('API key is missing. Please configure your API key.');
      }
      if (errorInfo.code === 103 || errorInfo.type === 'invalid_access_key') {
        throw new Error('Invalid API key. Please check your configuration.');
      }
      if (errorInfo.code === 105 || errorInfo.type === 'https_access_restricted') {
        throw new Error('HTTPS access requires a paid plan. The app uses HTTP which should work on the free tier.');
      }
      throw new Error(errorInfo.info || 'Failed to fetch weather data');
    }

    return response.data;
  } catch (error) {
    console.error('Weather fetch error:', error);
    
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error.info || 'Server error occurred');
    }
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
      throw new Error('Network error. Please check your internet connection and try again.');
    }
    if (error.message.includes('City') || error.message.includes('API') || error.message.includes('Network') || error.message.includes('HTTPS')) {
      throw error;
    }
    throw new Error(`Failed to fetch weather data: ${error.message || 'Unknown error'}`);
  }
};
