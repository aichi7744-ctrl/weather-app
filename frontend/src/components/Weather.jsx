import React, { useState } from "react";
import { getWeather } from "../services/api";

const Weather = () => {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const fetchWeather = async () => {
    try {
      const res = await getWeather(city);
      console.log("API RESPONSE:", res.data); // 👈 ADD THIS
      setData(res.data);
    } catch (err) {
      alert("City not found");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Weather App</h2>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Search</button>

      {data && data.current && (
        <div>
          <h3>{data.location.name}</h3>
          <p>Temp: {data.current.temp_c} °C</p>
          <p>Weather: {data.current.condition.text}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
