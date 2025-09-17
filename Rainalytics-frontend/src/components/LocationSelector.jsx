import { useState } from 'react';

const LocationSelector = ({ location, onChange }) => {
  const [isManual, setIsManual] = useState(false);

  const handleLocationChange = (field, value) => {
    onChange({
      ...location,
      [field]: value
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white">Location Details</h3>
      
      <div className="flex items-center mb-4">
        <input
          type="checkbox"
          id="manual-location"
          checked={isManual}
          onChange={(e) => setIsManual(e.target.checked)}
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-blue-300 rounded"
        />
        <label htmlFor="manual-location" className="ml-2 text-sm text-blue-200">
          Enter location manually
        </label>
      </div>

      {isManual ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-2">
                City
              </label>
              <input
                type="text"
                value={location.city}
                onChange={(e) => handleLocationChange('city', e.target.value)}
                className="w-full px-3 py-2 bg-blue-900/30 border border-blue-600/50 rounded-lg text-white placeholder-blue-300/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter city"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-2">
                State
              </label>
              <input
                type="text"
                value={location.state}
                onChange={(e) => handleLocationChange('state', e.target.value)}
                className="w-full px-3 py-2 bg-blue-900/30 border border-blue-600/50 rounded-lg text-white placeholder-blue-300/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter state"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-blue-200 mb-2">
              Pincode
            </label>
            <input
              type="text"
              value={location.pincode}
              onChange={(e) => handleLocationChange('pincode', e.target.value)}
              className="w-full px-3 py-2 bg-blue-900/30 border border-blue-600/50 rounded-lg text-white placeholder-blue-300/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter pincode"
            />
          </div>
        </div>
      ) : (
        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            Use Current Location
          </label>
          <button
            type="button"
            onClick={() => {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                  (position) => {
                    // In a real app, you'd reverse geocode here
                    handleLocationChange('city', 'Auto-detected');
                    handleLocationChange('state', 'Based on your location');
                  },
                  (error) => {
                    console.error('Geolocation error:', error);
                  }
                );
              }
            }}
            className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
          >
            Detect My Location
          </button>
        </div>
      )}
    </div>
  );
};

export default LocationSelector;