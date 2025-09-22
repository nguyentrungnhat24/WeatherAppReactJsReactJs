# 🌤️ Weather App - Progressive Web App

Một ứng dụng thời tiết đẹp được xây dựng với React và Vite, hỗ trợ hoàn toàn offline và có thể cài đặt như một ứng dụng native.

## ✨ Tính năng

### 🎯 Tính năng chính
- **Thời tiết hiện tại**: Hiển thị thông tin chi tiết về thời tiết hiện tại
- **Dự báo 5 ngày**: Dự báo thời tiết cho 5 ngày tới với thông tin chi tiết
- **Tìm kiếm thành phố**: Tìm kiếm thời tiết theo tên thành phố
- **Vị trí hiện tại**: Tự động lấy thời tiết theo vị trí GPS
- **Giao diện đẹp**: UI/UX hiện đại và responsive

### 📱 Progressive Web App (PWA)
- **Cài đặt offline**: Có thể cài đặt như ứng dụng native
- **Hoạt động offline**: Hoạt động hoàn toàn khi không có internet
- **Cache thông minh**: Tự động cache dữ liệu và assets
- **Thông báo**: Hiển thị trạng thái kết nối mạng
- **Responsive**: Tối ưu cho mọi thiết bị

### 🌍 Hỗ trợ đa ngôn ngữ
- Giao diện tiếng Việt
- Dữ liệu thời tiết bằng tiếng Việt
- Mô tả thời tiết bằng tiếng Việt

## 🚀 Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js 16+ 
- npm hoặc yarn

### Cài đặt dependencies
```bash
npm install
```

### Chạy ứng dụng development
```bash
npm run dev
```

### Build cho production
```bash
npm run build
```

### Preview build
```bash
npm run preview
```

## 🔧 Cấu hình API

1. Đăng ký tài khoản tại [OpenWeatherMap](https://openweathermap.org/api)
2. Lấy API key miễn phí
3. Thay thế `YOUR_API_KEY_HERE` trong file `src/services/weatherService.js` bằng API key của bạn

```javascript
const API_KEY = 'your_actual_api_key_here';
```

## 📁 Cấu trúc project

```
weather-app/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── pwa-192x192.svg       # PWA icon 192x192
│   └── pwa-512x512.svg       # PWA icon 512x512
├── src/
│   ├── components/            # React components
│   │   ├── CitySearch.jsx    # Component tìm kiếm thành phố
│   │   ├── CurrentWeather.jsx # Component thời tiết hiện tại
│   │   ├── WeatherForecast.jsx # Component dự báo thời tiết
│   │   ├── PWAInstallPrompt.jsx # Component prompt cài đặt PWA
│   │   ├── OfflineIndicator.jsx # Component hiển thị trạng thái offline
│   │   └── PWAInfo.jsx       # Component thông tin PWA
│   ├── hooks/
│   │   └── useWeather.js     # Custom hook quản lý state thời tiết
│   ├── services/
│   │   └── weatherService.js # Service gọi OpenWeatherMap API
│   ├── utils/
│   │   └── weatherUtils.js   # Utility functions
│   ├── App.jsx               # Component chính
│   └── main.jsx              # Entry point
├── index.html                # HTML template
├── vite.config.js            # Vite configuration với PWA
├── tailwind.config.js        # Tailwind CSS configuration
└── package.json
```

## 🛠️ Công nghệ sử dụng

- **React 18**: Framework UI
- **Vite**: Build tool và dev server
- **Tailwind CSS**: CSS framework
- **Vite PWA Plugin**: Hỗ trợ PWA
- **Workbox**: Service worker và caching
- **Lucide React**: Icon library
- **OpenWeatherMap API**: Dữ liệu thời tiết

## 📱 Cài đặt PWA

### Trên Chrome/Edge (Desktop)
1. Mở ứng dụng trong trình duyệt
2. Nhấn vào biểu tượng cài đặt (⋮) ở góc phải
3. Chọn "Cài đặt ứng dụng" hoặc "Install app"

### Trên Safari (iOS)
1. Mở ứng dụng trong Safari
2. Nhấn nút Share (□↗)
3. Chọn "Thêm vào màn hình chính"

### Trên Chrome (Android)
1. Mở ứng dụng trong Chrome
2. Nhấn nút menu (⋮)
3. Chọn "Thêm vào màn hình chính"

## 🔄 Tính năng Offline

Ứng dụng tự động:
- Cache tất cả assets (HTML, CSS, JS, images)
- Cache dữ liệu API thời tiết
- Hiển thị dữ liệu đã cache khi offline
- Tự động cập nhật khi có kết nối mạng
- Thông báo trạng thái kết nối

## 🎨 Customization

### Thay đổi theme colors
Chỉnh sửa trong `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      secondary: '#your-color',
    }
  }
}
```

### Thêm thành phố mới
Chỉnh sửa trong `src/components/CitySearch.jsx`:
```javascript
const popularCities = ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Nha Trang', 'Your City'];
```

## 🐛 Troubleshooting

### API không hoạt động
- Kiểm tra API key trong `weatherService.js`
- Đảm bảo API key có quyền truy cập
- Kiểm tra console để xem lỗi

### PWA không cài đặt được
- Đảm bảo đang chạy trên HTTPS hoặc localhost
- Kiểm tra manifest.json có hợp lệ
- Đảm bảo service worker đã đăng ký

### Styling không hiển thị
- Kiểm tra Tailwind CSS đã được cài đặt
- Chạy lại `npm run dev`
- Kiểm tra PostCSS configuration

## 📄 License

MIT License - Xem file LICENSE để biết thêm chi tiết.

## 🤝 Contributing

Mọi đóng góp đều được chào đón! Vui lòng:
1. Fork project
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## 📞 Support

Nếu có vấn đề gì, vui lòng tạo issue trên GitHub hoặc liên hệ qua email.

---

**Lưu ý**: Đây là project demo, trong môi trường production cần thêm các tính năng bảo mật và tối ưu hóa khác.