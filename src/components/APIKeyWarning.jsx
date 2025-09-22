import React, { useState } from 'react';
import { AlertTriangle, ExternalLink, Copy, Check } from 'lucide-react';

const APIKeyWarning = () => {
  const [copied, setCopied] = useState(false);

  const apiKeyPlaceholder = 'YOUR_API_KEY_HERE';
  const currentApiKey = 'f34e2243a3f0a4467603a343a6c2e1d9'; // API key hiện tại

  const handleCopy = () => {
    navigator.clipboard.writeText('src/services/weatherService.js');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Chỉ hiển thị warning nếu đang sử dụng placeholder API key
  if (currentApiKey !== apiKeyPlaceholder) {
    return null;
  }

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-6">
      <div className="flex items-start space-x-3">
        <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-yellow-800 mb-2">
            Cần cấu hình API Key
          </h3>
          <p className="text-yellow-700 mb-4">
            Để sử dụng ứng dụng, bạn cần đăng ký API key miễn phí từ OpenWeatherMap.
          </p>
          
          <div className="space-y-3">
            <div className="bg-white p-4 rounded-lg border border-yellow-200">
              <h4 className="font-medium text-gray-800 mb-2">Các bước thực hiện:</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
                <li>Truy cập <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline inline-flex items-center">
                  OpenWeatherMap API <ExternalLink className="w-3 h-3 ml-1" />
                </a></li>
                <li>Đăng ký tài khoản miễn phí</li>
                <li>Lấy API key từ dashboard</li>
                <li>Thay thế API key trong file code</li>
              </ol>
            </div>

            <div className="bg-gray-100 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">File cần chỉnh sửa:</span>
                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-1 text-xs text-gray-600 hover:text-gray-800"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Đã copy!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy path</span>
                    </>
                  )}
                </button>
              </div>
              <code className="text-sm bg-white px-2 py-1 rounded border">
                src/services/weatherService.js
              </code>
            </div>

            <div className="bg-gray-100 p-4 rounded-lg">
              <span className="text-sm font-medium text-gray-700 block mb-2">Dòng cần thay đổi:</span>
              <code className="text-sm bg-white px-2 py-1 rounded border block">
                const API_KEY = '{apiKeyPlaceholder}';
              </code>
              <span className="text-xs text-gray-600 mt-1 block">
                Thay thế bằng API key thực tế của bạn
              </span>
            </div>
          </div>

          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800">
              <strong>Lưu ý:</strong> API key miễn phí cho phép 1000 calls/ngày, đủ cho việc phát triển và test.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APIKeyWarning;
