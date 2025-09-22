import React from 'react';
import { formatShortDate, getWeatherIcon, getWeatherDescription, formatTemperature } from '../utils/weatherUtils';

const WeatherForecast = ({ forecast }) => {
    if (!forecast || !forecast.list) {
        return (
            <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Dự báo thời tiết</h2>
                <div className="flex items-center justify-center min-h-32">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                        <p className="text-gray-600">Đang tải dự báo...</p>
                    </div>
                </div>
            </div>
        );
    }

    // Lọc dữ liệu dự báo theo ngày (lấy 5 ngày tiếp theo)
    const dailyForecasts = [];
    const seenDates = new Set();

    forecast.list.forEach(item => {
        const date = new Date(item.dt * 1000).toDateString();
        if (!seenDates.has(date) && dailyForecasts.length < 5) {
            seenDates.add(date);
            dailyForecasts.push({
                date: item.dt,
                weather: item.weather[0],
                temp: {
                    min: item.main.temp_min,
                    max: item.main.temp_max
                },
                humidity: item.main.humidity,
                windSpeed: item.wind.speed
            });
        }
    });

    return (
        <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Dự báo 5 ngày</h2>

            <div className="space-y-4">
                {dailyForecasts.map((day, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                    >
                        {/* Date */}
                        <div className="flex-shrink-0 w-20">
                            <div className="text-sm font-medium text-gray-600">
                                {formatShortDate(day.date)}
                            </div>
                        </div>

                        {/* Weather icon and description */}
                        <div className="flex items-center flex-1 mx-4">
                            <img
                                src={getWeatherIcon(day.weather.icon)}
                                alt={day.weather.description}
                                className="w-12 h-12 mr-3"
                            />
                            <div>
                                <div className="text-sm font-medium text-gray-800">
                                    {getWeatherDescription(day.weather.icon)}
                                </div>
                                <div className="text-xs text-gray-500">
                                    Độ ẩm {day.humidity}%
                                </div>
                            </div>
                        </div>

                        {/* Temperature range */}
                        <div className="flex-shrink-0 text-right">
                            <div className="flex items-center space-x-2">
                                <span className="text-lg font-bold text-gray-800">
                                    {formatTemperature(day.temp.max)}
                                </span>
                                <span className="text-sm text-gray-500">/</span>
                                <span className="text-sm text-gray-500">
                                    {formatTemperature(day.temp.min)}
                                </span>
                            </div>
                            <div className="text-xs text-gray-500">
                                {day.windSpeed.toFixed(1)} m/s
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Additional info */}
            <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                <div className="text-sm text-blue-800">
                    <p className="font-medium mb-1">📊 Thông tin dự báo</p>
                    <p>Dữ liệu được cập nhật mỗi 3 giờ từ OpenWeatherMap API</p>
                </div>
            </div>
        </div>
    );
};

export default WeatherForecast;
