import React from 'react'
// import img from "../../assets/clouds.svg";
import { FaSearch } from 'react-icons/fa';

function SearchSection({getWeatherDetails}) {
      const API_KEY = import.meta.env.VITE_API_KEY;
      console.log('API_KEY:',API_KEY);
    const apikey = '14b523d864f34868b2a74904250309'
  const handleCitySearch = (e) =>{
    e.preventDefault();

    const searchInput = e.target.querySelector(".search-input");
    const API_URL = `http://api.weatherapi.com/v1/forecast.json?key=${apikey}&Q=${searchInput.value}&days=2`
    getWeatherDetails(API_URL);
  }
  return (
 
   <div className="search-section">
  
          <form action="#" className="search-form" onSubmit={handleCitySearch}>
           <span> <FaSearch className="search-icon" /></span>
            <input
              type="text"
              placeholder="☁️ Enter location..."
              className="search-input"
              required
            />
          </form>

          {/* <button className="location-button">
            <span className="material-symbols-outlined">my_location</span>
          </button> */}
        </div>
  )
}

export default SearchSection