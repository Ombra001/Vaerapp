import { useState } from "react";

export default function WeatherSearch({ onWeather }) {
  const [city, setCity] = useState("");

  async function fetchWeather() {
    if (!city) return;

    const apiKey = "29d1dfbbbdcb65bc3aef105608ce8a14";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.cod === 200) {
      onWeather(data);
    }
  }

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Søk etter by..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Søk</button>
    </div>
  );
}
