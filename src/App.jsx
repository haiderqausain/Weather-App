// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import "./Saas/main.scss";
// import { FaSearch } from 'react-icons/fa';
import { useState } from "react";
import SearchSection from "./component/SearchSection/SearchSection";
// import img from "./assets/clouds.svg";
import WeatherSection from "./component/WeatherSection/WeatherSection";
import HourlyForecastLi from "./component/HourlyForecastLi/HourlyForecastLi";
import { weatherCodes } from "./constant";

function App() {
  const [currentWeather, setCurrentWeather] = useState({});
  const [hourlyForecast, setHourlyForecast] = useState([]);

  const filterHourlyForecast= (HourlyData) => {
    const currentHour = new Date().setMinutes(0,0,0);
    const next24Hours = new Date(currentHour + 24 * 60 * 60 * 1000);
//filter hourly data to only  include the hours
const next24HoursData = HourlyData.filter(({ time }) => {
    const forecastTime = new Date(time).getTime();
    return forecastTime >= currentHour && forecastTime < next24Hours;
  });

 setHourlyForecast(next24HoursData);
  }
  const getWeatherDetails = async (API_URL) => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      const temperature = Math.floor(data.current.temp_c);
      const description = data.current.condition.text;
      const weatherIcon = Object.keys(weatherCodes).find(icon => weatherCodes[icon].includes(data.current.condition.code));

      setCurrentWeather({ temperature, description, weatherIcon });

      const combinedHourlyForecast = [...data.forecast.forecastday[0].hour, ...data.forecast.forecastday[1].hour];
      filterHourlyForecast(combinedHourlyForecast);
    } catch (error) {
      console.error(error);
    } 
  };

  return (
    <>
      <div className="container">
        {/* search section */}
        <SearchSection getWeatherDetails={getWeatherDetails} />
        {/* weather section */}
        <WeatherSection currentWeather={currentWeather} />
  
      </div>
    </>
  );
}

export default App;