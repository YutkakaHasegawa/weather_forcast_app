import { getWeatherLabel } from '../../api/weatherApi';

function WeeklyForecast({ items }) {
  if (!items.length) {
    return <p>週間予報データがありません。</p>;
  }

  return (
    <div className="forecast-list weekly">
      {items.map((item) => (
        <div key={item.day} className="forecast-item">
          <p>{item.day}</p>
          <p>最高 {item.maxTemp}°C</p>
          <p>最低 {item.minTemp}°C</p>
          <p>{getWeatherLabel(item.weatherCode)}</p>
          <p>降水確率 {item.precipitationProbability}%</p>
        </div>
      ))}
    </div>
  );
}

export default WeeklyForecast;
