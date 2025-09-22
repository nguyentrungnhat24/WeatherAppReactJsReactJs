// Chuyển đổi nhiệt độ từ Kelvin sang Celsius
export const kelvinToCelsius = (kelvin) => {
  return Math.round(kelvin - 273.15);
};

// Chuyển đổi nhiệt độ từ Celsius sang Fahrenheit
export const celsiusToFahrenheit = (celsius) => {
  return Math.round((celsius * 9/5) + 32);
};

// Format nhiệt độ
export const formatTemperature = (temp, unit = 'C') => {
  return `${Math.round(temp)}°${unit}`;
};

// Format thời gian
export const formatTime = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Format ngày
export const formatDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('vi-VN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Format ngày ngắn
export const formatShortDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('vi-VN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });
};

// Lấy icon thời tiết
export const getWeatherIcon = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

// Lấy mô tả thời tiết bằng tiếng Việt
export const getWeatherDescription = (weatherCode) => {
  const descriptions = {
    '01d': 'Trời nắng',
    '01n': 'Đêm quang',
    '02d': 'Ít mây',
    '02n': 'Đêm ít mây',
    '03d': 'Mây rải rác',
    '03n': 'Đêm mây rải rác',
    '04d': 'Nhiều mây',
    '04n': 'Đêm nhiều mây',
    '09d': 'Mưa rào',
    '09n': 'Đêm mưa rào',
    '10d': 'Mưa',
    '10n': 'Đêm mưa',
    '11d': 'Giông bão',
    '11n': 'Đêm giông bão',
    '13d': 'Tuyết',
    '13n': 'Đêm tuyết',
    '50d': 'Sương mù',
    '50n': 'Đêm sương mù'
  };
  
  return descriptions[weatherCode] || 'Không xác định';
};

// Lấy màu nền theo thời tiết
export const getWeatherBackgroundColor = (weatherCode) => {
  const colors = {
    '01d': 'from-yellow-400 to-orange-500', // Nắng
    '01n': 'from-blue-900 to-purple-900',   // Đêm quang
    '02d': 'from-blue-400 to-yellow-400',   // Ít mây
    '02n': 'from-blue-800 to-purple-800',   // Đêm ít mây
    '03d': 'from-gray-400 to-blue-400',     // Mây rải rác
    '03n': 'from-gray-700 to-blue-800',     // Đêm mây rải rác
    '04d': 'from-gray-500 to-gray-600',     // Nhiều mây
    '04n': 'from-gray-800 to-gray-900',     // Đêm nhiều mây
    '09d': 'from-gray-500 to-blue-600',     // Mưa rào
    '09n': 'from-gray-700 to-blue-800',     // Đêm mưa rào
    '10d': 'from-blue-500 to-gray-600',     // Mưa
    '10n': 'from-blue-700 to-gray-800',     // Đêm mưa
    '11d': 'from-purple-600 to-gray-700',   // Giông bão
    '11n': 'from-purple-800 to-gray-900',   // Đêm giông bão
    '13d': 'from-blue-200 to-white',        // Tuyết
    '13n': 'from-blue-400 to-gray-600',     // Đêm tuyết
    '50d': 'from-gray-400 to-gray-500',     // Sương mù
    '50n': 'from-gray-600 to-gray-800'      // Đêm sương mù
  };
  
  return colors[weatherCode] || 'from-gray-400 to-blue-500';
};

// Lấy hướng gió
export const getWindDirection = (degrees) => {
  const directions = ['Bắc', 'Đông Bắc', 'Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
};

// Format tốc độ gió
export const formatWindSpeed = (speed, unit = 'm/s') => {
  if (unit === 'km/h') {
    return `${Math.round(speed * 3.6)} km/h`;
  }
  return `${speed} m/s`;
};

// Lấy chỉ số UV
export const getUVIndex = (uvIndex) => {
  if (uvIndex <= 2) return { level: 'Thấp', color: 'text-green-600' };
  if (uvIndex <= 5) return { level: 'Trung bình', color: 'text-yellow-600' };
  if (uvIndex <= 7) return { level: 'Cao', color: 'text-orange-600' };
  if (uvIndex <= 10) return { level: 'Rất cao', color: 'text-red-600' };
  return { level: 'Cực cao', color: 'text-purple-600' };
};

// Lấy chỉ số nhiệt độ cảm giác
export const getFeelsLike = (temp, humidity, windSpeed) => {
  // Công thức đơn giản để tính cảm giác nhiệt độ
  let feelsLike = temp;
  
  // Ảnh hưởng của độ ẩm
  if (humidity > 80) feelsLike += 2;
  else if (humidity > 60) feelsLike += 1;
  
  // Ảnh hưởng của gió
  if (windSpeed > 5) feelsLike -= 2;
  else if (windSpeed > 3) feelsLike -= 1;
  
  return Math.round(feelsLike);
};

// Lọc dự báo theo ngày
export const filterForecastByDay = (forecastList) => {
  const dailyForecasts = {};
  
  forecastList.forEach(item => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!dailyForecasts[date]) {
      dailyForecasts[date] = [];
    }
    dailyForecasts[date].push(item);
  });
  
  return Object.values(dailyForecasts).map(dayForecasts => ({
    date: dayForecasts[0].dt,
    forecasts: dayForecasts,
    minTemp: Math.min(...dayForecasts.map(f => f.main.temp_min)),
    maxTemp: Math.max(...dayForecasts.map(f => f.main.temp_max)),
    avgTemp: Math.round(dayForecasts.reduce((sum, f) => sum + f.main.temp, 0) / dayForecasts.length),
    weather: dayForecasts[Math.floor(dayForecasts.length / 2)].weather[0] // Lấy thời tiết giữa ngày
  }));
};
