export default function WeatherBox({ data }) {
  const icon = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <div className="weather-box fade-in">
      <h2>{data.name}</h2>
      <img src={iconUrl} alt="weather icon" />
      <p className="temp">{Math.round(data.main.temp)}°C</p>
      <p className="desc">{data.weather[0].description}</p>
    </div>
  );
}
