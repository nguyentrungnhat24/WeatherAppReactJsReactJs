import React, { useState } from "react";
import { Search, MapPin, RefreshCw } from "lucide-react";

const CitySearch = ({ onSearch, onGetCurrentLocation, loading }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [recentSearches, setRecentSearches] = useState([]);

  // Load recent searches from localStorage
  React.useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // Add to recent searches
      const newRecent = [
        searchTerm.trim(),
        ...recentSearches.filter((item) => item !== searchTerm.trim()),
      ].slice(0, 5);
      setRecentSearches(newRecent);
      localStorage.setItem("recentSearches", JSON.stringify(newRecent));

      onSearch(searchTerm.trim());
      setSearchTerm("");
    }
  };

  const handleRecentSearch = (city) => {
    onSearch(city);
    setSearchTerm("");
  };

  const handleCurrentLocation = () => {
    onGetCurrentLocation();
  };

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg mb-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
        Tìm kiếm thời tiết
      </h2>

      {/* Search form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Nhập tên thành phố..."
            className="w-full pl-12 pr-24 sm:pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            disabled={loading}
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <button
            type="submit"
            disabled={loading || !searchTerm.trim()}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : "Tìm"}
          </button>
        </div>
      </form>

      {/* Current location button */}
      <button
        onClick={handleCurrentLocation}
        disabled={loading}
        className="w-full flex items-center justify-center space-x-2 bg-green-600 text-white py-3 px-4 rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-4"
      >
        <MapPin className="w-5 h-5" />
        <span>Lấy vị trí hiện tại</span>
      </button>

      {/* Recent searches */}
      {recentSearches.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            Tìm kiếm gần đây
          </h3>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((city, index) => (
              <button
                key={index}
                onClick={() => handleRecentSearch(city)}
                className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Popular cities */}
      <div className="mt-4">
        <h3 className="text-sm font-medium text-gray-600 mb-2">
          Thành phố phổ biến
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {["Hà Nội", "Huế", "Đà Nẵng", "Nha Trang"].map((city) => (
            <button
              key={city}
              onClick={() => handleRecentSearch(city)}
              className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm hover:bg-blue-100 transition-colors text-center"
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CitySearch;
