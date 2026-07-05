import { getWeatherLabel } from '../../api/weatherApi';

function CurrentWeather({ weather }) {
  if (!weather) {
    return <p>天気情報を読み込んでいます。</p>;
  }

  return (
    <div className="weather-card">
      <p className="temperature">{weather.temperature}°C</p>
      <p>{getWeatherLabel(weather.weatherCode)}</p>
      <p>風速: {weather.windSpeed} km/h</p>
      <p>更新時刻: {weather.time}</p>
    </div>
  );
}

export default CurrentWeather;
