import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

const OfflineIndicator = () => {
    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [showIndicator, setShowIndicator] = useState(false);

    useEffect(() => {
        const handleOnline = () => {
            setIsOnline(true);
            setShowIndicator(true);
            setTimeout(() => setShowIndicator(false), 3000);
        };

        const handleOffline = () => {
            setIsOnline(false);
            setShowIndicator(true);
        };

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    if (!showIndicator) return null;

    return (
        <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ${isOnline ? 'animate-slide-up' : 'animate-pulse'
            }`}>
            <div className={`flex items-center space-x-2 px-4 py-2 rounded-full shadow-lg ${isOnline
                ? 'bg-green-500 text-white'
                : 'bg-red-500 text-white'
                }`}>
                {isOnline ? (
                    <>
                        <Wifi className="w-4 h-4" />
                        <span className="text-sm font-medium">Đã kết nối lại</span>
                    </>
                ) : (
                    <>
                        <WifiOff className="w-4 h-4" />
                        <span className="text-sm font-medium">Đang offline - Dữ liệu đã lưu</span>
                    </>
                )}
            </div>
        </div>
    );
};

export default OfflineIndicator;
