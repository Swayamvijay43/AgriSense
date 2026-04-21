import axios from 'axios';
import User from '../models/User.js';

const OPENWEATHER_PLACEHOLDER = 'your-openweathermap-api-key-here';

const weatherCodeDescriptions = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Light freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snowfall',
  73: 'Moderate snowfall',
  75: 'Heavy snowfall',
  77: 'Snow grains',
  80: 'Slight showers',
  81: 'Moderate showers',
  82: 'Violent showers',
  85: 'Light snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail'
};

const weatherCodeIcons = {
  0: '01d',
  1: '02d',
  2: '03d',
  3: '04d',
  45: '50d',
  48: '50d',
  51: '09d',
  53: '09d',
  55: '09d',
  56: '13d',
  57: '13d',
  61: '10d',
  63: '10d',
  65: '10d',
  66: '13d',
  67: '13d',
  71: '13d',
  73: '13d',
  75: '13d',
  77: '13d',
  80: '09d',
  81: '09d',
  82: '09d',
  85: '13d',
  86: '13d',
  95: '11d',
  96: '11d',
  99: '11d'
};

const hasUsableOpenWeatherKey = (apiKey) =>
  Boolean(apiKey && apiKey.trim() && apiKey !== OPENWEATHER_PLACEHOLDER);

const createForecastBuckets = (daily) =>
  (daily.time || []).slice(0, 5).map((date, index) => ({
    date,
    tempMax: daily.temperature_2m_max?.[index] ?? null,
    tempMin: daily.temperature_2m_min?.[index] ?? null,
    precipitation: daily.precipitation_sum?.[index] ?? 0,
    weatherCode: daily.weather_code?.[index] ?? 0,
    description: weatherCodeDescriptions[daily.weather_code?.[index]] || 'Weather update unavailable',
    icon: weatherCodeIcons[daily.weather_code?.[index]] || '03d'
  }));

const buildAlert = ({ humidity, rainfall, weatherCode, temperature }) => {
  if (humidity >= 85 && rainfall >= 5) {
    return 'High moisture and rainfall expected - risk of fungal disease. Monitor leaves closely.';
  }
  if ([95, 96, 99].includes(weatherCode)) {
    return 'Thunderstorm risk detected - avoid spraying and protect exposed crops.';
  }
  if (temperature >= 35) {
    return 'Heat stress conditions likely - irrigate early and reduce transplant shock.';
  }
  if (temperature <= 12) {
    return 'Cool conditions expected - watch sensitive crops and nursery beds.';
  }
  return 'Conditions look manageable. Continue routine irrigation and field monitoring.';
};

const buildPestRisk = ({ temperature, humidity }) => {
  if (temperature >= 26 && temperature <= 34 && humidity >= 70) {
    return 'High';
  }
  if (temperature >= 20 && humidity >= 55) {
    return 'Medium';
  }
  return 'Low';
};

const mapOpenWeatherCurrent = (data) => ({
  temperature: data.main.temp,
  feelsLike: data.main.feels_like,
  humidity: data.main.humidity,
  pressure: data.main.pressure,
  description: data.weather[0].description,
  icon: data.weather[0].icon,
  windSpeed: data.wind?.speed || 0,
  visibility: data.visibility ? data.visibility / 1000 : null
});

const resolveLocation = async (req) => {
  const city = req.query.city?.trim();
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (city) {
    if (hasUsableOpenWeatherKey(apiKey)) {
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${apiKey}`,
          { timeout: 10000 }
        );

        if (response.data?.length) {
          const match = response.data[0];
          return { city: match.name, lat: match.lat, lon: match.lon };
        }
      } catch (error) {
        console.warn('OpenWeather geocoding failed, falling back to Open-Meteo:', error.message);
      }
    }

    const fallback = await axios.get(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
      { timeout: 10000 }
    );

    if (!fallback.data?.results?.length) {
      throw new Error('City not found');
    }

    const match = fallback.data.results[0];
    return { city: match.name, lat: match.latitude, lon: match.longitude };
  }

  const user = await User.findById(req.user?._id);

  if (!user || user.location?.lat === undefined || user.location?.lon === undefined) {
    throw new Error('User location not found. Please update your profile with location coordinates.');
  }

  return {
    city: user.city || 'Your location',
    lat: user.location.lat,
    lon: user.location.lon
  };
};

const getOpenWeatherPayload = async ({ lat, lon, city, includeForecast = false }) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  const currentResponse = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`,
    { timeout: 10000 }
  );

  const current = mapOpenWeatherCurrent(currentResponse.data);
  let forecast = [];

  if (includeForecast) {
    const forecastResponse = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`,
      { timeout: 10000 }
    );

    const dayMap = new Map();
    forecastResponse.data.list.forEach((entry) => {
      const date = entry.dt_txt.split(' ')[0];
      if (!dayMap.has(date)) {
        dayMap.set(date, []);
      }
      dayMap.get(date).push(entry);
    });

    forecast = [...dayMap.entries()].slice(0, 5).map(([date, entries]) => {
      const temps = entries.map((entry) => entry.main.temp);
      const weather = entries[Math.floor(entries.length / 2)]?.weather?.[0];
      const rain = entries.reduce((sum, entry) => sum + (entry.rain?.['3h'] || 0), 0);

      return {
        date,
        tempMax: Math.max(...temps),
        tempMin: Math.min(...temps),
        precipitation: rain,
        weatherCode: null,
        description: weather?.description || 'Forecast unavailable',
        icon: weather?.icon || '03d'
      };
    });
  }

  return {
    location: {
      city,
      coordinates: { lat, lon }
    },
    weather: current,
    forecast,
    source: 'openweather'
  };
};

const getOpenMeteoPayload = async ({ lat, lon, city, includeForecast = false }) => {
  const params = includeForecast
    ? '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&forecast_days=5'
    : '';

  const response = await axios.get(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,surface_pressure,weather_code,wind_speed_10m,visibility${params}&timezone=auto`,
    { timeout: 10000 }
  );

  const current = response.data.current;
  const weatherCode = current.weather_code;

  return {
    location: {
      city,
      coordinates: { lat, lon }
    },
    weather: {
      temperature: current.temperature_2m,
      feelsLike: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      pressure: current.surface_pressure,
      description: weatherCodeDescriptions[weatherCode] || 'Current conditions unavailable',
      icon: weatherCodeIcons[weatherCode] || '03d',
      windSpeed: current.wind_speed_10m || 0,
      visibility: current.visibility ? current.visibility / 1000 : null
    },
    forecast: includeForecast ? createForecastBuckets(response.data.daily || {}) : [],
    source: 'open-meteo'
  };
};

const getWeatherPayload = async (location, includeForecast = false) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (hasUsableOpenWeatherKey(apiKey)) {
    try {
      return await getOpenWeatherPayload({ ...location, includeForecast });
    } catch (error) {
      const status = error.response?.status;
      if (status && status !== 401 && status !== 403) {
        throw error;
      }
      console.warn('OpenWeather request failed, using Open-Meteo fallback:', error.message);
    }
  }

  return getOpenMeteoPayload({ ...location, includeForecast });
};

export const getCurrentWeather = async (req, res) => {
  try {
    const location = await resolveLocation(req);
    const payload = await getWeatherPayload(location, false);
    res.json(payload);
  } catch (error) {
    console.error('Weather API Error:', error.response?.data || error.message);
    const status = error.message.includes('not found') ? 404 : 500;
    res.status(status).json({
      message: error.message.includes('User location')
        ? error.message
        : 'Failed to fetch weather data',
      error: error.response?.data?.message || error.message
    });
  }
};

export const getWeatherOverview = async (req, res) => {
  try {
    const location = await resolveLocation(req);
    const payload = await getWeatherPayload(location, true);
    const humidity = payload.weather.humidity || 0;
    const temperature = payload.weather.temperature || 0;
    const rainfall = payload.forecast?.[0]?.precipitation || 0;
    const weatherCode = payload.forecast?.[0]?.weatherCode ?? null;

    res.json({
      ...payload,
      farmingAlert: buildAlert({ humidity, rainfall, weatherCode, temperature }),
      pestRisk: buildPestRisk({ temperature, humidity })
    });
  } catch (error) {
    console.error('Weather overview error:', error.response?.data || error.message);
    const status = error.message === 'City not found' ? 404 : 500;
    res.status(status).json({
      message: error.message.includes('User location')
        ? error.message
        : error.message === 'City not found'
          ? 'City not found'
          : 'Failed to fetch weather data'
    });
  }
};

