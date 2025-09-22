const API_KEY = 'f34e2243a3f0a4467603a343a6c2e1d9'; // Bạn cần thay thế bằng API key thực tế
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

class WeatherService {
    constructor() {
        this.apiKey = API_KEY;
    }

    // Lấy thời tiết hiện tại theo tọa độ
    async getCurrentWeatherByCoords(lat, lon) {
        try {
            const response = await fetch(
                `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric&lang=vi`
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching current weather:', error);
            throw error;
        }
    }

    // Lấy thời tiết hiện tại theo tên thành phố
    async getCurrentWeatherByCity(city) {
        try {
            const response = await fetch(
                `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric&lang=vi`
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching current weather:', error);
            throw error;
        }
    }

    // Lấy dự báo thời tiết 5 ngày
    async getForecastByCoords(lat, lon) {
        try {
            const response = await fetch(
                `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric&lang=vi`
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching forecast:', error);
            throw error;
        }
    }

    // Lấy dự báo thời tiết 5 ngày theo tên thành phố
    async getForecastByCity(city) {
        try {
            const response = await fetch(
                `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric&lang=vi`
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching forecast:', error);
            throw error;
        }
    }

    // Lấy thời tiết theo tọa độ hiện tại của người dùng
    async getWeatherByCurrentLocation() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation is not supported by this browser.'));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    try {
                        const { latitude, longitude } = position.coords;
                        const currentWeather = await this.getCurrentWeatherByCoords(latitude, longitude);
                        const forecast = await this.getForecastByCoords(latitude, longitude);

                        resolve({
                            current: currentWeather,
                            forecast: forecast
                        });
                    } catch (error) {
                        reject(error);
                    }
                },
                (error) => {
                    reject(new Error(`Geolocation error: ${error.message}`));
                }
            );
        });
    }
}

export default new WeatherService();
