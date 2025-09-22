import React, { useEffect } from 'react';
import { useWeather } from './hooks/useWeather';
import CitySearch from './components/CitySearch';
import CurrentWeather from './components/CurrentWeather';
import WeatherForecast from './components/WeatherForecast';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import OfflineIndicator from './components/OfflineIndicator';
import PWAInfo from './components/PWAInfo';
import APIKeyWarning from './components/APIKeyWarning';
import './App.css';

function App() {
  const {
    weather,
    forecast,
    loading,
    error,
    location,
    getWeatherByCity,
    getCurrentLocationWeather,
    clearError
  } = useWeather();

  // Load weather for Hanoi by default
  useEffect(() => {
    if (!weather && !loading) {
      getWeatherByCity('Hà Nội');
    }
  }, [weather, loading, getWeatherByCity]);

  // Register service worker for PWA
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then((registration) => {
            console.log('SW registered: ', registration);
          })
          .catch((registrationError) => {
            console.log('SW registration failed: ', registrationError);
          });
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🌤️ Weather App</h1>
          <p className="text-white text-opacity-90">Ứng dụng thời tiết với hỗ trợ offline</p>
        </header>

        {/* API Key Warning */}
        <APIKeyWarning />

        {/* Search Section */}
        <CitySearch
          onSearch={getWeatherByCity}
          onGetCurrentLocation={getCurrentLocationWeather}
          loading={loading}
        />

        {/* Error Message */}
        {error && (
          <div className="mb-6">
            <ErrorMessage
              message={error}
              onRetry={clearError}
            />
          </div>
        )}

        {/* Loading State */}
        {loading && !weather && (
          <div className="mb-6">
            <LoadingSpinner message="Đang tải dữ liệu thời tiết..." />
          </div>
        )}

        {/* Weather Content */}
        {weather && (
          <div className="space-y-6">
            {/* Current Weather */}
            <CurrentWeather weather={weather} location={location} />

            {/* Forecast */}
            <WeatherForecast forecast={forecast} />
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-12 text-white text-opacity-75">
          <p className="text-sm">
            Dữ liệu từ{' '}
            <a
              href="https://openweathermap.org"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-opacity-100"
            >
              OpenWeatherMap
            </a>
          </p>
          <p className="text-xs mt-2">
            Ứng dụng hoạt động offline sau khi tải lần đầu
          </p>
        </footer>
      </div>

      {/* PWA Components */}
      <PWAInstallPrompt />
      <OfflineIndicator />
      <PWAInfo />
    </div>
  );
}

export default App;
