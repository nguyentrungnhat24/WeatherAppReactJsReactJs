import React, { useState } from 'react';
import { Info, Smartphone, Wifi, Download } from 'lucide-react';

const PWAInfo = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Info Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors z-40"
      >
        <Info className="w-6 h-6 mx-auto" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Về Weather App</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {/* PWA Features */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                    <Smartphone className="w-5 h-5 mr-2 text-blue-600" />
                    Progressive Web App
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      Cài đặt như ứng dụng native
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      Hoạt động offline hoàn toàn
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      Tải nhanh và mượt mà
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      Thông báo push (sắp có)
                    </li>
                  </ul>
                </div>

                {/* Offline Support */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                    <Wifi className="w-5 h-5 mr-2 text-blue-600" />
                    Hỗ trợ Offline
                  </h3>
                  <p className="text-gray-600">
                    Dữ liệu thời tiết được lưu trữ cục bộ và tự động cập nhật khi có kết nối internet.
                    Bạn có thể xem thông tin thời tiết ngay cả khi không có mạng.
                  </p>
                </div>

                {/* Installation */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                    <Download className="w-5 h-5 mr-2 text-blue-600" />
                    Cài đặt ứng dụng
                  </h3>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-800 mb-2">
                      <strong>Trên Chrome/Edge:</strong> Nhấn vào biểu tượng cài đặt (⋮) → "Cài đặt ứng dụng"
                    </p>
                    <p className="text-sm text-blue-800 mb-2">
                      <strong>Trên Safari (iOS):</strong> Nhấn nút Share → "Thêm vào màn hình chính"
                    </p>
                    <p className="text-sm text-blue-800">
                      <strong>Trên Android:</strong> Nhấn nút menu → "Thêm vào màn hình chính"
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Tính năng</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Thời tiết hiện tại chi tiết</li>
                    <li>• Dự báo 5 ngày tới</li>
                    <li>• Tìm kiếm theo thành phố</li>
                    <li>• Vị trí hiện tại tự động</li>
                    <li>• Giao diện đẹp và responsive</li>
                    <li>• Hoạt động trên mọi thiết bị</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500 text-center">
                  Dữ liệu từ{' '}
                  <a 
                    href="https://openweathermap.org" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    OpenWeatherMap API
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PWAInfo;
