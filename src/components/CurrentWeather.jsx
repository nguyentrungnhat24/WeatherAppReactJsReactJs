import React from 'react';
import { MapPin, Thermometer, Droplets, Wind, Eye, Sunrise, Sunset } from 'lucide-react';
import {
    formatTemperature,
    formatTime,
    formatDate,
    getWeatherIcon,
    getWeatherDescription,
    getWeatherBackgroundColor,
    getWindDirection,
    formatWindSpeed,
    getFeelsLike
} from '../utils/weatherUtils';

const CurrentWeather = ({ weather, location }) => {
    if (!weather || !location) {
        return (
            <div className="flex items-center justify-center min-h-96">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Đang tải dữ liệu thời tiết...</p>
                </div>
            </div>
        );
    }

    const {
        main: { temp, feels_like, humidity, pressure },
        weather: [currentWeather],
        wind: { speed: windSpeed, deg: windDeg },
        visibility,
        sys: { sunrise, sunset }
    } = weather;

    const weatherIcon = currentWeather.icon;
    const bgGradient = getWeatherBackgroundColor(weatherIcon);
    const feelsLike = getFeelsLike(temp, humidity, windSpeed);

    return (
        <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${bgGradient} text-white p-6 shadow-xl`}>
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full translate-y-12 -translate-x-12"></div>
            </div>

            {/* Location */}
            <div className="relative z-10 flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5 mr-2" />
                <span className="text-lg font-medium">{location.name}, {location.country}</span>
            </div>

            {/* Main weather info */}
            <div className="relative z-10 text-center mb-6">
                <div className="flex items-center justify-center mb-4">
                    <img
                        src={getWeatherIcon(weatherIcon)}
                        alt={currentWeather.description}
                        className="w-20 h-20"
                    />
                </div>
                <div className="text-5xl sm:text-6xl font-light mb-2">{formatTemperature(temp)}</div>
                <div className="text-lg sm:text-xl font-medium mb-1">{getWeatherDescription(weatherIcon)}</div>
                <div className="text-xs sm:text-sm opacity-90">
                    Cảm giác như {formatTemperature(feelsLike)}
                </div>
            </div>

            {/* Date and time */}
            <div className="relative z-10 text-center mb-6">
                <div className="text-base sm:text-lg">{formatDate(weather.dt)}</div>
                <div className="text-xs sm:text-sm opacity-90">{formatTime(weather.dt)}</div>
            </div>

            {/* Weather details grid */}
            <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Humidity */}
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-3 sm:p-4 text-center">
                    <Droplets className="w-6 h-6 mx-auto mb-2 opacity-90" />
                    <div className="text-sm opacity-90">Độ ẩm</div>
                    <div className="text-lg font-semibold">{humidity}%</div>
                </div>

                {/* Wind */}
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-3 sm:p-4 text-center">
                    <Wind className="w-6 h-6 mx-auto mb-2 opacity-90" />
                    <div className="text-sm opacity-90">Gió</div>
                    <div className="text-lg font-semibold">{formatWindSpeed(windSpeed)}</div>
                    <div className="text-xs opacity-75">{getWindDirection(windDeg)}</div>
                </div>

                {/* Pressure */}
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-3 sm:p-4 text-center">
                    <Thermometer className="w-6 h-6 mx-auto mb-2 opacity-90" />
                    <div className="text-sm opacity-90">Áp suất</div>
                    <div className="text-lg font-semibold">{pressure} hPa</div>
                </div>

                {/* Visibility */}
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-3 sm:p-4 text-center">
                    <Eye className="w-6 h-6 mx-auto mb-2 opacity-90" />
                    <div className="text-sm opacity-90">Tầm nhìn</div>
                    <div className="text-lg font-semibold">{Math.round(visibility / 1000)} km</div>
                </div>
            </div>

            {/* Sunrise/Sunset */}
            <div className="relative z-10 flex justify-center mt-6 space-x-6 sm:space-x-8">
                <div className="text-center">
                    <Sunrise className="w-5 h-5 mx-auto mb-1 opacity-90" />
                    <div className="text-sm opacity-90">Mặt trời mọc</div>
                    <div className="font-semibold">{formatTime(sunrise)}</div>
                </div>
                <div className="text-center">
                    <Sunset className="w-5 h-5 mx-auto mb-1 opacity-90" />
                    <div className="text-sm opacity-90">Mặt trời lặn</div>
                    <div className="font-semibold">{formatTime(sunset)}</div>
                </div>
            </div>
        </div>
    );
};

export default CurrentWeather;
