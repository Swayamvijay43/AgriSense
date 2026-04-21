import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Compass, MapPinned, UserPlus } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Farmer',
    city: '',
    lat: '',
    lon: '',
    farmSize: '',
    soilType: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            lat: position.coords.latitude.toString(),
            lon: position.coords.longitude.toString()
          });
        },
        () => {
          setError('Could not get location. Please enter manually.');
        }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.lat || !formData.lon) {
      setError('Location coordinates are required. Please enter or get your location.');
      return;
    }

    setLoading(true);

    const registrationData = {
      ...formData,
      location: {
        lat: parseFloat(formData.lat),
        lon: parseFloat(formData.lon)
      },
      farmSize: formData.farmSize ? parseFloat(formData.farmSize) : 0
    };

    delete registrationData.lat;
    delete registrationData.lon;

    const result = await register(registrationData);
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="glass-panel grid gap-8 rounded-[32px] p-8 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:p-12">
          <section>
            <span className="status-pill">Join the network</span>
            <h1 className="section-heading mt-6 max-w-md">
              Build a profile that personalizes weather, marketplace, and advisory tools.
            </h1>
            <p className="section-copy max-w-md">
              The more context you add, the better AgriSense can tailor local insights and future AI recommendations to your farm.
            </p>
            <div className="mt-8 space-y-4">
              <div className="glass-panel-strong rounded-3xl p-5">
                <Compass className="mb-3 h-6 w-6 text-primary-700" />
                <p className="font-semibold text-slate-900">Local relevance</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Save your coordinates for weather data and region-specific suggestions.
                </p>
              </div>
              <div className="glass-panel-strong rounded-3xl p-5">
                <MapPinned className="mb-3 h-6 w-6 text-amber-600" />
                <p className="font-semibold text-slate-900">Farm context</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Add acreage and soil type now so the dashboard becomes more useful immediately.
                </p>
              </div>
            </div>
          </section>

          <section>
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900">Create your account</h2>
              <p className="mt-3 text-sm text-slate-600">
                Already registered?{' '}
                <Link to="/login" className="font-semibold text-primary-700 hover:text-primary-800">
                  Sign in instead
                </Link>
              </p>
            </div>
            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="field-label">Full name</label>
                  <input id="name" name="name" type="text" required className="field-input" value={formData.name} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="email" className="field-label">Email</label>
                  <input id="email" name="email" type="email" required className="field-input" value={formData.email} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="password" className="field-label">Password</label>
                  <input id="password" name="password" type="password" required minLength={6} className="field-input" value={formData.password} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="role" className="field-label">Role</label>
                  <select id="role" name="role" className="field-input" value={formData.role} onChange={handleChange}>
                    <option value="Farmer">Farmer</option>
                    <option value="Expert">Expert</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="city" className="field-label">City</label>
                  <input id="city" name="city" type="text" required className="field-input" value={formData.city} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="farmSize" className="field-label">Farm size (acres)</label>
                  <input id="farmSize" name="farmSize" type="number" step="0.1" className="field-input" value={formData.farmSize} onChange={handleChange} />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="soilType" className="field-label">Soil type</label>
                  <input id="soilType" name="soilType" type="text" className="field-input" placeholder="e.g., Clay, Sandy, Loamy" value={formData.soilType} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="lat" className="field-label">Latitude</label>
                  <input id="lat" name="lat" type="number" step="any" required className="field-input" placeholder="e.g., 28.6139" value={formData.lat} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="lon" className="field-label">Longitude</label>
                  <div className="mt-2 flex gap-3">
                    <input id="lon" name="lon" type="number" step="any" required className="field-input mt-0 flex-1" placeholder="e.g., 77.2090" value={formData.lon} onChange={handleChange} />
                    <button type="button" onClick={handleGetLocation} className="secondary-button shrink-0 px-4">
                      <MapPinned className="h-4 w-4" />
                      Locate
                    </button>
                  </div>
                </div>
              </div>
              <button type="submit" disabled={loading} className="primary-button w-full">
                <UserPlus className="h-4 w-4" />
                {loading ? 'Creating account...' : 'Create account'}
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Register;

