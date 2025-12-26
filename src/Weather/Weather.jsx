
import React, { useEffect, useState } from 'react';
import broken from './broken_clouds.png';
import clear from './Clear_Sky.png';
import few from './few_cloud.png';
import mist from './mist.png';
import scatter from './scatter_clouds.png';
import searchIcon from './search.png';
import shower from './showe_rain.png';
import snow from './snow.png';
import thunder from './tunder.png';
import './Weather.css';

function WeatherDetails({ icon, temp, city, country, lat, lon, speed, humidity }) {
  return (
    <div className="weather-details">
      <div id="img_icon">
        <img src={icon} alt="Weather icon" />
      </div>
      <div className="city">{city}, {country}</div>
      <div className="coord">
        <div id="lat"><span>Lat:</span> <span>{lat}</span></div>
        <div id="lon"><span>Lon:</span> <span>{lon}</span></div>
      </div>
      <div id="weather">
        <div className="temp">Temp - {temp}°C</div>
        <div className="speed">Speed - {speed} m/s</div>
        <div className="humidity">Humidity - {humidity}%</div>
      </div>
    </div>
  );
}

function Weather() {
  const API_KEY = import.meta.env.VITE_WEATHER_API; 
  const [text, setText] = useState("Chennai");
  const [icon, setIcon] = useState(clear);
  const [city, setCity] = useState("Chennai");
  const [country, setCountry] = useState("IN");
  const [lon, setLon] = useState(0);
  const [lat, setLat] = useState(0);
  const [humidity, setHumidity] = useState(0);
  const [temp, setTemp] = useState(0);
  const [speed, setSpeed] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const weatherMap = {
    "01d": clear, "01n": clear,
    "02d": few, "02n": few,
    "03d": scatter, "03n": scatter,
    "04d": broken, "04n": broken,
    "09d": shower, "09n": shower,
    "10d": shower, "10n": shower,
    "11d": thunder, "11n": thunder,
    "13d": snow, "13n": snow,
    "50d": mist, "50n": mist,
  };

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError("");
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${API_KEY}&units=metric`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.cod === "404") {
        setError("City not found. Please try again.");
      } else {
        setTemp(Math.floor(data.main.temp));
        setCity(data.name);
        setCountry(data.sys.country);
        setLat(data.coord.lat);
        setLon(data.coord.lon);
        setSpeed(data.wind.speed);
        setHumidity(data.main.humidity);
        setIcon(weatherMap[data.weather[0].icon] || clear);
      }
    } catch (e) {
      console.error("Error fetching weather data:", e);
      setError("Failed to fetch data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []); // 

  return (
    <div>
      <h1>WEATHER APPLICATION</h1>
      <div className="container">
        <div className="input_container">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter city..."
            onKeyDown={(e) => e.key === 'Enter' && fetchWeather()} 
          />
          <div className="searchIcon" onClick={fetchWeather}>
            <img src={searchIcon} alt="Search" />
          </div>
        </div>

        {error && <p className="error-message">{error}</p>}
        {loading ? (
          <p style={{ textAlign: "center" }}>Loading...</p>
        ) : (
          <WeatherDetails
            icon={icon}
            temp={temp}
            city={city}
            country={country}
            speed={speed}
            humidity={humidity}
            lat={lat}
            lon={lon}
          />
        )}
      </div>
    </div>
  );
}

export default Weather;
