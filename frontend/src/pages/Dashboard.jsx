import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import {
  ArrowRight,
  Cloud,
  Droplet,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Thermometer,
  Wind
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/weather/current');
      setWeather(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="glass-panel rounded-[30px] p-8 sm:p-10">
          <span className="status-pill">Daily briefing</span>
          <h1 className="mt-5 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            Welcome back, {user?.name}!
          </h1>
          <p className="section-copy max-w-2xl">
            Today&apos;s overview keeps local weather, support programs, and next actions within easy reach so you can plan faster.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/schemes" className="primary-button">
              Explore schemes
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/community" className="secondary-button">
              Visit community
            </Link>
          </div>
        </section>

        <section className="glass-panel-strong rounded-[30px] p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            Platform focus
          </p>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-white/70 p-4">
              <div className="flex items-center gap-3">
                <SunMedium className="h-5 w-5 text-amber-600" />
                <p className="font-semibold text-slate-900">Weather-led planning</p>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Coordinate irrigation, labor, and market visits around local conditions.
              </p>
            </div>
            <div className="rounded-3xl bg-white/70 p-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-emerald-700" />
                <p className="font-semibold text-slate-900">Verified opportunities</p>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Keep an eye on schemes and tools that can lower risk and improve output.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="glass-panel mt-6 rounded-[30px] p-6 sm:p-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Current Weather</h2>
            <p className="mt-1 text-sm text-slate-600">Live field conditions from your configured location.</p>
          </div>
          <button
            onClick={fetchWeather}
            className="secondary-button px-4 py-2"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-2 text-slate-600">Loading weather data...</p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        ) : weather ? (
          <div>
            <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-[28px] bg-gradient-to-br from-sky-50 to-sky-100 p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Temperature</p>
                    <p className="text-3xl font-bold text-slate-900">
                      {weather.weather.temperature}°C
                    </p>
                  </div>
                  <Thermometer className="w-8 h-8 text-blue-600" />
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  Feels like {weather.weather.feelsLike}°C
                </p>
              </div>

              <div className="rounded-[28px] bg-gradient-to-br from-cyan-50 to-cyan-100 p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Humidity</p>
                    <p className="text-3xl font-bold text-slate-900">
                      {weather.weather.humidity}%
                    </p>
                  </div>
                  <Droplet className="w-8 h-8 text-cyan-600" />
                </div>
              </div>

              <div className="rounded-[28px] bg-gradient-to-br from-stone-50 to-stone-100 p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Wind Speed</p>
                    <p className="text-3xl font-bold text-slate-900">
                      {weather.weather.windSpeed} m/s
                    </p>
                  </div>
                  <Wind className="w-8 h-8 text-gray-600" />
                </div>
              </div>

              <div className="rounded-[28px] bg-gradient-to-br from-emerald-50 to-lime-100 p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Condition</p>
                    <p className="text-lg font-semibold capitalize text-slate-900">
                      {weather.weather.description}
                    </p>
                  </div>
                  <Cloud className="w-8 h-8 text-emerald-700" />
                </div>
                {weather.weather.icon && (
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.weather.icon}@2x.png`}
                    alt={weather.weather.description}
                    className="mt-2 h-14 w-14"
                  />
                )}
              </div>
            </div>

            <div className="rounded-[28px] bg-white/70 p-5">
              <p className="text-sm text-slate-600">
                Location: <span className="font-semibold text-slate-900">{weather.location.city}</span>
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Coordinates: {weather.location.coordinates.lat.toFixed(4)},{' '}
                {weather.location.coordinates.lon.toFixed(4)}
              </p>
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="glass-panel rounded-[30px] p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link to="/schemes" className="flex items-center justify-between rounded-3xl bg-primary-50 px-4 py-4 transition hover:bg-primary-100">
              <span className="font-medium text-primary-900">View Government Schemes</span>
              <ArrowRight className="h-4 w-4 text-primary-700" />
            </Link>
            <Link to="/community" className="flex items-center justify-between rounded-3xl bg-sky-50 px-4 py-4 transition hover:bg-sky-100">
              <span className="font-medium text-sky-900">Connect with Community</span>
              <ArrowRight className="h-4 w-4 text-sky-700" />
            </Link>
            <Link to="/marketplace" className="flex items-center justify-between rounded-3xl bg-emerald-50 px-4 py-4 transition hover:bg-emerald-100">
              <span className="font-medium text-emerald-900">Browse Marketplace</span>
              <ArrowRight className="h-4 w-4 text-emerald-700" />
            </Link>
          </div>
        </div>

        <div className="glass-panel rounded-[30px] p-6">
          <h3 className="mb-4 flex items-center text-xl font-bold text-slate-900">
            <Sparkles className="w-5 h-5 mr-2 text-primary-600" />
            AI Tools
          </h3>
          <div className="space-y-3">
            <div className="rounded-3xl bg-white/70 p-4">
              <p className="font-medium text-slate-900">Crop Prediction</p>
              <p className="text-sm text-slate-600">
                Get AI-powered crop recommendations based on soil analysis
              </p>
              <p className="mt-1 text-xs italic text-slate-500">
                Coming soon - Connect to ML service
              </p>
            </div>
            <div className="rounded-3xl bg-white/70 p-4">
              <p className="font-medium text-slate-900">Disease Detection</p>
              <p className="text-sm text-slate-600">
                Upload plant images for instant disease identification
              </p>
              <p className="mt-1 text-xs italic text-slate-500">
                Coming soon - Connect to ML service
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

