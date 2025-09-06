import React, { useState } from "react";

const iconMap = {
  Clouds: "☁️",
  Rain: "🌧️",
  Clear: "☀️",
  Snow: "❄️",
  Thunderstorm: "⛈️",
  Drizzle: "🌦️",
  Mist: "🌫️",
  Fog: "🌁",
};

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const apiKey = "your_actual_api_key"; // Replace with your real API key

  async function getWeather() {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
      const response = await fetch(url);
      const data = await response.json();

      // Debug log to check API response
      console.log("API response:", data);

      if (data.cod === 200) {
        // Destructure needed data safely
        const {
          main: { temp, humidity },
          weather: [{ main: weatherMain, description }],
          wind: { speed: windSpeed },
        } = data;

        setWeather({
          icon: iconMap[weatherMain] || "🌤️",
          temp: temp !== undefined ? Math.round(temp) : "--", // fallback if temp undefined
          description,
          humidity,
          wind: windSpeed,
        });
      } else {
        setError("City not found!");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to fetch weather data.");
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      getWeather();
    }
  }

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
          style={styles.input}
        />
        <button onClick={getWeather} style={styles.button}>
          Get Weather
        </button>

        <div style={styles.weatherInfo}>
          <div style={styles.icon}>
            {loading ? "⏳" : error ? "❓" : weather?.icon || "☀️"}
          </div>
          <div style={styles.temp}>
            {loading
              ? "--°C"
              : error
              ? "--°C"
              : weather && weather.temp !== "--"
              ? `${weather.temp}°C`
              : "--°C"}
          </div>
          <div style={styles.description}>
            {loading
              ? "Loading..."
              : error
              ? error
              : weather
              ? weather.description
              : "Waiting..."}
          </div>
          <div style={styles.details}>
            {loading || error || !weather
              ? ""
              : `Humidity: ${weather.humidity}% | Wind: ${weather.wind} m/s`}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  body: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
  },
  container: {
    backgroundColor: "rgba(28, 23, 23, 0.15)",
    backdropFilter: "blur(10px)",
    borderRadius: 16,
    boxShadow: "0 4px 20px rgba(147, 121, 121, 0.3)",
    padding: 30,
    width: 320,
    color: "#140d0d",
    textAlign: "center",
  },
  input: {
    width: "80%",
    padding: 10,
    marginBottom: 20,
    border: "none",
    borderRadius: 8,
    fontSize: 16,
  },
  button: {
    padding: "10px 20px",
    background: "#fff",
    color: "#333",
    border: "none",
    borderRadius: 8,
    fontWeight: "bold",
    cursor: "pointer",
    marginBottom: 20,
  },
  weatherInfo: {},
  icon: {
    fontSize: 48,
  },
  temp: {
    fontSize: 36,
    fontWeight: "bold",
  },
  description: {
    fontSize: 20,
    margin: "10px 0",
    textTransform: "capitalize",
  },
  details: {
    fontSize: 14,
    marginTop: 10,
  },
};
