import { getWeatherLabel } from '../../api/weatherApi';

function HourlyForecast({ items }) {
  if (!items.length) {
    return <p>予報データがありません。</p>;
  }

  return (
    <div className="forecast-list">
      {items.map((item) => (
        <div key={item.time} className="forecast-item">
          <p>{item.time}</p>
          <p>{item.temperature}°C</p>
          <p>{getWeatherLabel(item.weatherCode)}</p>
          <p>降水確率 {item.precipitationProbability}%</p>
        </div>
      ))}
    </div>
  );
}

export default HourlyForecast;
