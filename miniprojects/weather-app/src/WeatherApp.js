import { useState } from "react";
import axios from "axios";

function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

 const getWeather = (city) => {
  if (!city) return;

  console.log("Fetching weather for:", city);

  const API_KEY = "81017fcfe24f70faabcc839cd5155b95"; // Replace with your OpenWeatherMap API key  

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
    .then(res => {
      if (!res.ok) {
        throw new Error("City not found");
      }
      return res.json();
    })
    .then(data => {
      setWeather(data);
      setError("");
    })
    .catch(err => {
      setError(err.message);
      setWeather(null);
    });
};

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h2>Weather App 🌦️</h2>

      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city"
      />
<button onClick={() => getWeather(city)}>Search</button>

      {/* Error */}
      {error && <p>{error}</p>}

      {/* Weather Data */}
      {weather && (
        <div>
          <h3>{weather.name}</h3>
          <p>🌡️ {weather.main.temp} °C</p>
          <p>🌤️ {weather.weather[0].main}</p>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;

