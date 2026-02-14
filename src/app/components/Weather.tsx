import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer } from 'lucide-react';

// Mock data for demonstration purposes
const MOCK_WEATHER = {
  temp: 22,
  condition: 'Partly Cloudy',
  humidity: 45,
  windSpeed: 12,
  location: 'San Francisco, CA',
  forecast: [
    { day: 'Mon', temp: 24, icon: Sun },
    { day: 'Tue', temp: 21, icon: Cloud },
    { day: 'Wed', temp: 19, icon: CloudRain },
    { day: 'Thu', temp: 22, icon: Sun },
    { day: 'Fri', temp: 23, icon: Cloud },
  ]
};

export const Weather = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(MOCK_WEATHER);

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const CurrentIcon = data.condition.includes('Sun') ? Sun : data.condition.includes('Rain') ? CloudRain : Cloud;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Weather</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Current Weather Card */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-2xl font-semibold">{data.location}</h3>
              <p className="text-blue-100 mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
            </div>
            <CurrentIcon size={48} className="text-blue-100" />
          </div>
          
          <div className="mt-8 flex items-baseline">
            <span className="text-6xl font-bold">{data.temp}°</span>
            <span className="text-2xl ml-2 text-blue-100">C</span>
          </div>
          <p className="text-blue-100 mt-2 text-lg">{data.condition}</p>

          <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-blue-400/30">
            <div className="flex flex-col items-center">
              <Wind size={20} className="mb-2 text-blue-200" />
              <span className="font-semibold">{data.windSpeed} km/h</span>
              <span className="text-xs text-blue-200">Wind</span>
            </div>
            <div className="flex flex-col items-center">
              <Droplets size={20} className="mb-2 text-blue-200" />
              <span className="font-semibold">{data.humidity}%</span>
              <span className="text-xs text-blue-200">Humidity</span>
            </div>
            <div className="flex flex-col items-center">
              <Thermometer size={20} className="mb-2 text-blue-200" />
              <span className="font-semibold">Normal</span>
              <span className="text-xs text-blue-200">Feels Like</span>
            </div>
          </div>
        </div>

        {/* Forecast */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4">5-Day Forecast</h3>
          <div className="space-y-4">
            {data.forecast.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <span className="w-16 font-medium text-gray-600">{item.day}</span>
                <div className="flex items-center text-blue-500">
                  <item.icon size={20} className="mr-2" />
                  <span className="text-sm">{item.condition || 'Clear'}</span>
                </div>
                <span className="font-bold text-gray-800">{item.temp}°</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
