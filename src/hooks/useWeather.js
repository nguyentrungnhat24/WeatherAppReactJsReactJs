import { useState, useEffect, useCallback } from 'react';
import weatherService from '../services/weatherService';

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState(null);

  // Lấy thời tiết theo tọa độ
  const getWeatherByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);
    
    try {
      const [currentWeather, forecastData] = await Promise.all([
        weatherService.getCurrentWeatherByCoords(lat, lon),
        weatherService.getForecastByCoords(lat, lon)
      ]);
      
      setWeather(currentWeather);
      setForecast(forecastData);
      setLocation({
        name: currentWeather.name,
        country: currentWeather.sys.country,
        lat,
        lon
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Lấy thời tiết theo tên thành phố
  const getWeatherByCity = useCallback(async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      const [currentWeather, forecastData] = await Promise.all([
        weatherService.getCurrentWeatherByCity(city),
        weatherService.getForecastByCity(city)
      ]);
      
      setWeather(currentWeather);
      setForecast(forecastData);
      setLocation({
        name: currentWeather.name,
        country: currentWeather.sys.country,
        lat: currentWeather.coord.lat,
        lon: currentWeather.coord.lon
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Lấy thời tiết theo vị trí hiện tại
  const getCurrentLocationWeather = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await weatherService.getWeatherByCurrentLocation();
      setWeather(data.current);
      setForecast(data.forecast);
      setLocation({
        name: data.current.name,
        country: data.current.sys.country,
        lat: data.current.coord.lat,
        lon: data.current.coord.lon
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Lấy dữ liệu từ localStorage nếu có
  useEffect(() => {
    const savedWeather = localStorage.getItem('weatherData');
    const savedLocation = localStorage.getItem('weatherLocation');
    
    if (savedWeather && savedLocation) {
      try {
        setWeather(JSON.parse(savedWeather));
        setLocation(JSON.parse(savedLocation));
      } catch (err) {
        console.error('Error loading saved weather data:', err);
      }
    }
  }, []);

  // Lưu dữ liệu vào localStorage khi có thay đổi
  useEffect(() => {
    if (weather && location) {
      localStorage.setItem('weatherData', JSON.stringify(weather));
      localStorage.setItem('weatherLocation', JSON.stringify(location));
    }
  }, [weather, location]);

  return {
    weather,
    forecast,
    loading,
    error,
    location,
    getWeatherByCoords,
    getWeatherByCity,
    getCurrentLocationWeather,
    clearError: () => setError(null)
  };
};
