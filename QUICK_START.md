# 🚀 Hướng dẫn nhanh - Weather App

## ⚡ Bắt đầu ngay

### 1. Cài đặt API Key
```bash
# Mở file src/services/weatherService.js
# Thay thế 'YOUR_API_KEY_HERE' bằng API key thực tế từ OpenWeatherMap
const API_KEY = 'your_api_key_here';
```

### 2. Chạy ứng dụng
```bash
npm install
npm run dev
```

### 3. Mở trình duyệt
Truy cập: `http://localhost:5173`

## 📱 Tính năng chính

✅ **Thời tiết hiện tại** - Nhiệt độ, độ ẩm, gió, áp suất  
✅ **Dự báo 5 ngày** - Thông tin chi tiết cho 5 ngày tới  
✅ **Tìm kiếm thành phố** - Tìm kiếm theo tên thành phố  
✅ **Vị trí GPS** - Tự động lấy thời tiết theo vị trí  
✅ **PWA Support** - Cài đặt như app native  
✅ **Offline Mode** - Hoạt động khi không có mạng  
✅ **Responsive** - Tối ưu cho mọi thiết bị  

## 🔧 Scripts hữu ích

```bash
npm run dev          # Chạy development server
npm run build        # Build cho production
npm run preview      # Preview build
npm run lint         # Kiểm tra lỗi code
npm run lint:fix     # Tự động sửa lỗi
```

## 🌐 API Key miễn phí

1. Truy cập: https://openweathermap.org/api
2. Đăng ký tài khoản miễn phí
3. Lấy API key từ dashboard
4. Thay thế trong `src/services/weatherService.js`

## 📱 Cài đặt PWA

### Chrome/Edge (Desktop)
- Nhấn ⋮ → "Cài đặt ứng dụng"

### Safari (iOS)  
- Nhấn Share → "Thêm vào màn hình chính"

### Chrome (Android)
- Nhấn ⋮ → "Thêm vào màn hình chính"

## 🎨 Tùy chỉnh

### Thay đổi màu sắc
Chỉnh sửa `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    }
  }
}
```

### Thêm thành phố
Chỉnh sửa `src/components/CitySearch.jsx`:
```javascript
const popularCities = ['Hà Nội', 'TP. HCM', 'Your City'];
```

## 🐛 Xử lý lỗi

### API không hoạt động
- Kiểm tra API key
- Xem console để debug
- Đảm bảo có kết nối internet

### PWA không cài đặt
- Chạy trên HTTPS hoặc localhost
- Kiểm tra manifest.json
- Đảm bảo service worker hoạt động

### Styling không hiển thị
- Kiểm tra Tailwind CSS
- Chạy lại `npm run dev`
- Kiểm tra PostCSS config

## 📞 Hỗ trợ

Nếu gặp vấn đề, hãy:
1. Kiểm tra console trong DevTools
2. Đọc README.md chi tiết
3. Tạo issue trên GitHub

---

**Chúc bạn sử dụng vui vẻ! 🌤️**

