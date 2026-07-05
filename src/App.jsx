import { useEffect, useState } from 'react';
import { fetchCityCoordinates, fetchWeatherForecast } from './api/weatherApi';
import SearchArea from './components/SearchArea/SearchArea';
import CurrentWeather from './components/CurrentWeather/CurrentWeather';
import HourlyForecast from './components/HourlyForecast/HourlyForecast';
import WeeklyForecast from './components/WeeklyForecast/WeeklyForecast';

function App() {
  const [searchTerm, setSearchTerm] = useState('Tokyo');
  const [city, setCity] = useState('Tokyo');
  const [currentWeather, setCurrentWeather] = useState(null);
  const [hourlyForecast, setHourlyForecast] = useState([]);
  const [weeklyForecast, setWeeklyForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadWeather = async (targetCity) => {
    if (!targetCity.trim()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      const location = await fetchCityCoordinates(targetCity);
      if (!location) {
        throw new Error('該当する都市が見つかりませんでした。');
      }

      const weatherData = await fetchWeatherForecast(location.latitude, location.longitude);
      setCity(location.name);
      setSearchTerm(location.name);
      setCurrentWeather(weatherData.current);
      setHourlyForecast(weatherData.hourly);
      setWeeklyForecast(weatherData.daily);
    } catch (err) {
      setError(err.message || '天気情報の取得に失敗しました。');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather('Tokyo');
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    loadWeather(searchTerm);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>天気予報アプリ</h1>
        <p>地域を検索して、現在・1日の天気・1週間の予報を確認できます。</p>
      </header>

      <SearchArea
        value={searchTerm}
        onChange={setSearchTerm}
        onSubmit={handleSubmit}
      />

      {loading && <p className="status">読み込み中...</p>}
      {error && <p className="status error">{error}</p>}

      <div className="content-grid">
        <section className="panel">
          <h2>{city} の現在の天気</h2>
          <CurrentWeather weather={currentWeather} />
        </section>

        <section className="panel">
          <h2>1日の天気</h2>
          <HourlyForecast items={hourlyForecast} />
        </section>

        <section className="panel wide">
          <h2>1週間の天気</h2>
          <WeeklyForecast items={weeklyForecast} />
        </section>
      </div>
    </div>
  );
}

export default App;
