import { useEffect, useState } from 'react';
import axios from 'axios';

const WeatherPage = () => {
  const [city, setCity] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchWeather = async (query = '') => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`/api/weather${query ? `?city=${encodeURIComponent(query)}` : ''}`);
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load weather.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="status-pill">Weather intelligence</span>
          <h1 className="mt-4 text-4xl font-extrabold text-slate-900">Current weather and 5-day forecast</h1>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchWeather(city);
          }}
          className="flex gap-3"
        >
          <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Enter city name" className="field-input mt-0 w-64" />
          <button className="primary-button">Search</button>
        </form>
      </div>

      {loading ? (
        <div className="glass-panel rounded-[30px] p-8 text-center text-slate-600">Loading weather...</div>
      ) : error ? (
        <div className="glass-panel rounded-[30px] p-8 text-center text-red-600">{error}</div>
      ) : data ? (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="glass-panel rounded-[30px] p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{data.location.city}</p>
              <div className="mt-4 flex items-start justify-between">
                <div>
                  <p className="text-5xl font-extrabold text-slate-900">{Math.round(data.weather.temperature)}°C</p>
                  <p className="mt-2 text-lg text-slate-600">{data.weather.description}</p>
                </div>
                <img src={`https://openweathermap.org/img/wn/${data.weather.icon}@2x.png`} alt={data.weather.description} className="h-20 w-20" />
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[24px] bg-white/70 p-4">
                  <p className="text-sm text-slate-500">Humidity</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">{data.weather.humidity}%</p>
                </div>
                <div className="rounded-[24px] bg-white/70 p-4">
                  <p className="text-sm text-slate-500">Wind</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">{data.weather.windSpeed} m/s</p>
                </div>
                <div className="rounded-[24px] bg-white/70 p-4">
                  <p className="text-sm text-slate-500">Feels like</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">{Math.round(data.weather.feelsLike)}°C</p>
                </div>
              </div>
            </div>
            <div className="glass-panel rounded-[30px] p-6">
              <h2 className="text-2xl font-bold text-slate-900">Field alerts</h2>
              <div className="mt-5 rounded-[24px] bg-amber-50 p-5 text-sm leading-6 text-amber-900">{data.farmingAlert}</div>
              <div className="mt-4 rounded-[24px] bg-emerald-50 p-5">
                <p className="text-sm font-semibold text-emerald-900">Pest risk level</p>
                <p className="mt-2 text-3xl font-extrabold text-emerald-900">{data.pestRisk}</p>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-[30px] p-6">
            <h2 className="text-2xl font-bold text-slate-900">5-day forecast</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              {data.forecast?.map((day) => (
                <div key={day.date} className="rounded-[24px] bg-white/70 p-4">
                  <p className="text-sm font-semibold text-slate-900">{day.date}</p>
                  <img src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`} alt={day.description} className="h-14 w-14" />
                  <p className="text-sm text-slate-600">{day.description}</p>
                  <p className="mt-2 text-sm text-slate-700">Max {Math.round(day.tempMax)}°C</p>
                  <p className="text-sm text-slate-700">Min {Math.round(day.tempMin)}°C</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default WeatherPage;
