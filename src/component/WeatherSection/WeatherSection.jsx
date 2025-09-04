import React from 'react';
import '../../Saas/main.scss';

function WeatherSection({ currentWeather }) {
  return (
    <div className="weather-section">
      <div className="current-weather">
        <div className="weather-icon position-relative d-inline-block">
          
          {/* 🔹 Bootstrap Loader */}
          <div className="spinner-border text-primary position-absolute top-50 start-50 translate-middle" role="status"></div>
          
          {/* 🔹 Your Image (static or dynamic) */}
          <img
            src={
              currentWeather?.weatherIcon
                ? `/assets/${currentWeather.weatherIcon}.svg`
                : `/assets/9743844.png`
            }
            alt="weather-icon"
          />
        </div>

        <h2 className="weather-temperature">
          {currentWeather.temperature} <span>°C</span>
        </h2>
        <p className="description">{currentWeather.description}</p>
      </div>
    </div>
  );
}

export default WeatherSection;
