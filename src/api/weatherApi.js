const GEO_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

export async function fetchCityCoordinates(city) {
  const response = await fetch(`${GEO_API_URL}?name=${encodeURIComponent(city)}&count=1&language=ja&format=json`);
  if (!response.ok) {
    throw new Error('位置情報の取得に失敗しました。');
  }

  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    return null;
  }

  const result = data.results[0];
  return {
    name: result.name,
    latitude: result.latitude,
    longitude: result.longitude,
  };
}

export async function fetchWeatherForecast(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current: 'temperature_2m,weather_code,wind_speed_10m',
    hourly: 'temperature_2m,weather_code,precipitation_probability',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'Asia/Tokyo',
  });

  const response = await fetch(`${WEATHER_API_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error('天気データの取得に失敗しました。');
  }

  const data = await response.json();

  return {
    current: formatCurrentWeather(data.current),
    hourly: formatHourlyWeather(data.hourly),
    daily: formatDailyWeather(data.daily),
  };
}

function formatCurrentWeather(current) {
  if (!current) {
    return null;
  }

  return {
    temperature: current.temperature_2m,
    windSpeed: current.wind_speed_10m,
    weatherCode: current.weather_code,
    time: current.time,
  };
}

function formatHourlyWeather(hourly) {
  if (!hourly) {
    return [];
  }

  return hourly.time.slice(0, 8).map((time, index) => ({
    time,
    temperature: hourly.temperature_2m[index],
    precipitationProbability: hourly.precipitation_probability[index],
    weatherCode: hourly.weather_code[index],
  }));
}

function formatDailyWeather(daily) {
  if (!daily) {
    return [];
  }

  return daily.time.map((day, index) => ({
    day,
    maxTemp: daily.temperature_2m_max[index],
    minTemp: daily.temperature_2m_min[index],
    precipitationProbability: daily.precipitation_probability_max[index],
    weatherCode: daily.weather_code[index],
  }));
}

export function getWeatherLabel(code) {
  const labels = {
    0: '晴れ',
    1: '主に晴れ',
    2: '部分的に曇り',
    3: '曇り',
    45: '霧',
    48: '霧',
    51: '小雨',
    53: '雨',
    55: '強い雨',
    61: '雨',
    63: '大雨',
    65: '非常に激しい雨',
    71: '雪',
    73: '大雪',
    75: '非常に強い雪',
    95: '雷雨',
    96: '雷雨',
    99: '雷雨',
  };

  return labels[code] || '不明';
}
