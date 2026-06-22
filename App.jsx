import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    try {
      const API_KEY = "26ae6aa453d2b8f028e238722c816672";

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();
      console.log(data);
      if (data.cod !== 200) {
        setError("City not found");
        setWeather(null);
        return;
      }

      setWeather(data);
      setError("");
    } catch (err) {
      setError("Something went wrong");
      setWeather(null);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Weather Dashboard</h1>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>
        Search
      </button>

      {error && <p>{error}</p>}

      {weather && (
        <div>
          <h2>{weather.name}</h2>

          <p>
            Temperature: {weather.main.temp}°C
          </p>

          <p>
            Humidity: {weather.main.humidity}%
          </p>

          <p>
            Wind Speed: {weather.wind.speed} m/s
          </p>
        </div>
      )}
    </div>
  );
}

export default App;