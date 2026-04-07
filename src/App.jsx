import WeatherSearch from "./WeatherSearch";
import WeatherBox from "./WeatherBox";
import "./App.css";
import { useState } from "react";

export default function App() {
  const [weather, setWeather] = useState(null);

  function getBackground() {
    if (!weather) return "app-default";

    const main = weather.weather[0].main.toLowerCase();

    if (main.includes("clear")) return "app-sun";
    if (main.includes("rain")) return "app-rain";
    if (main.includes("snow")) return "app-snow";
    if (main.includes("cloud")) return "app-cloud";

    return "app-default";
  }

  return (
    <div className={`app-container ${getBackground()}`}>
      <WeatherSearch onWeather={setWeather} />
      {weather && <WeatherBox data={weather} />}
    </div>
  );
}
