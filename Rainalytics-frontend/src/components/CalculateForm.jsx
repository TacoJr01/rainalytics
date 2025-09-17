"use client";
import React, { useState, useEffect } from "react";

export default function CalculateForm({ onCalculate, loading = false }) {
  const [roofArea, setRoofArea] = useState(100);
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [roofType, setRoofType] = useState("concrete");
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState("");

  // Function to get location using Geolocation API
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser");
      return;
    }

    setIsLocating(true);
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          
          // Reverse geocode to get address details
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          
          if (response.ok) {
            const locationData = await response.json();
            setCity(locationData.city || "");
            setStateName(locationData.principalSubdivision || "");
            setPincode(locationData.postcode || "");
          }
        } catch (error) {
          console.error("Geocoding error:", error);
          setLocationError("Could not retrieve location details");
        } finally {
          setIsLocating(false);
        }
      },
      (error) => {
        setIsLocating(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError("Location access denied. Please allow location access or enter details manually.");
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationError("Location information unavailable.");
            break;
          case error.TIMEOUT:
            setLocationError("Location request timed out.");
            break;
          default:
            setLocationError("Unknown error occurred while getting location.");
            break;
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  };

  function validate() {
    if (!roofArea || roofArea <= 0) return "Roof area must be > 0";
    if (!pincode && !city) return "Provide pincode or city";
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const v = validate();
    if (v) {
      alert(v);
      return;
    }
    const payload = {
      roofArea: Number(roofArea),
      location: {
        pincode: pincode.trim() || undefined,
        city: city.trim() || undefined,
        state: stateName.trim() || undefined,
      },
      roofType,
    };
    onCalculate(payload);
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gradient-to-br from-blue-800/30 to-purple-900/30 backdrop-blur-md rounded-2xl shadow-xl p-6 border border-white/10">
      <div className="mb-4">
        <label className="block text-sm font-medium text-blue-100">
          Roof area (m²)
        </label>
        <input
          type="number"
          min="0"
          step="0.1"
          value={roofArea}
          onChange={(e) => setRoofArea(e.target.value)}
          className="mt-1 block w-full bg-blue-900/30 border border-blue-600/50 rounded-lg px-3 py-2 text-white placeholder-blue-300/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
          placeholder="Enter roof area"
        />
        <p className="text-xs text-blue-300 mt-1">
          Enter the total horizontal projected area of the roof.
        </p>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-blue-100">Location</label>
          <button
            type="button"
            onClick={getCurrentLocation}
            disabled={isLocating}
            className="text-xs bg-blue-600 hover:bg-blue-700 text-white py-1 px-2 rounded flex items-center disabled:opacity-50"
          >
            {isLocating ? (
              <>
                <svg className="animate-spin h-3 w-3 mr-1 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Detecting...
              </>
            ) : (
              <>
                <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Use my location
              </>
            )}
          </button>
        </div>
        
        {locationError && (
          <div className="text-xs text-red-300 mb-2 bg-red-900/30 p-2 rounded">
            {locationError}
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs text-blue-200">Pincode</label>
            <input
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="mt-1 block w-full bg-blue-900/30 border border-blue-600/50 rounded-lg px-3 py-2 text-white placeholder-blue-300/70 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm text-sm"
              placeholder="560001"
            />
          </div>
          <div>
            <label className="block text-xs text-blue-200">City</label>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-1 block w-full bg-blue-900/30 border border-blue-600/50 rounded-lg px-3 py-2 text-white placeholder-blue-300/70 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm text-sm"
              placeholder="Bengaluru"
            />
          </div>
          <div>
            <label className="block text-xs text-blue-200">State</label>
            <input
              value={stateName}
              onChange={(e) => setStateName(e.target.value)}
              className="mt-1 block w-full bg-blue-900/30 border border-blue-600/50 rounded-lg px-3 py-2 text-white placeholder-blue-300/70 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm text-sm"
              placeholder="Karnataka"
            />
          </div>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-blue-100">Roof type</label>
        <select
          value={roofType}
          onChange={(e) => setRoofType(e.target.value)}
          className="mt-1 block w-full bg-blue-900/30 border border-blue-600/50 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
        >
          <option value="concrete">Concrete</option>
          <option value="metal">Metal / Sheet</option>
          <option value="tiled">Tiled</option>
          <option value="asphalt">Asphalt</option>
        </select>
        <p className="text-xs text-blue-300 mt-1">
          Runoff coefficient will be adjusted by roof type.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg shadow-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50"
          disabled={loading}
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Calculating…
            </>
          ) : (
            "Calculate"
          )}
        </button>

        <button
          type="button"
          className="px-3 py-2 border border-blue-400/50 text-blue-100 rounded-lg hover:bg-blue-700/20 transition-colors duration-200 text-sm"
          onClick={() => {
            setRoofArea(100);
            setPincode("");
            setCity("");
            setStateName("");
            setRoofType("concrete");
            setLocationError("");
          }}
        >
          Reset
        </button>
      </div>
    </form>
  );
}