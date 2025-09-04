  import React from 'react'
//   import img from "../../assets/clouds.svg";
  import "../../Saas/main.scss"

  function HourlyForecastLi() {
    return (
        <div className="hourly-forecast">
            <ul className="weather-list">
              <li className="weather-item">
                <p className="time">00:00 </p>
                {/* <img src={img} alt="time" className="weather-icon" /> */}
                <p className="temperature">20°C</p>
              </li>
              <li className="weather-item">
                <p className="time">00:00 </p>
                {/* <img src={img} alt="time" className="weather-icon" /> */}
                <p className="temperature">20°C</p>
              </li>
              <li className="weather-item">
                <p className="time">00:00 </p>
                {/* <img src={img} alt="time" className="weather-icon" /> */}
                <p className="temperature">20°C</p>
              </li>
              <li className="weather-item">
                <p className="time">00:00 </p>
                {/* <img src={img} alt="time" className="weather-icon" /> */}
                <p className="temperature">20°C</p>
              </li>
              <li className="weather-item">
                <p className="time">00:00 </p>
                {/* <img src={img} alt="time" className="weather-icon" /> */}
                <p className="temperature">20°C</p>
              </li>
              <li className="weather-item">
                <p className="time">00:00 </p>
                {/* <img src={img} alt="time" className="weather-icon" /> */}
                <p className="temperature">20°C</p>
              </li>
              <li className="weather-item">
                <p className="time">00:00 </p>
                {/* <img src={img} alt="time" className="weather-icon" /> */}
                <p className="temperature">20°C</p>
              </li>
            </ul>
          </div>
    )
  }
  
  export default HourlyForecastLi