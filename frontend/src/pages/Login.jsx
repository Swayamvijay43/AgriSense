import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Leaf, LogIn, ShieldCheck, Sparkles } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="glass-panel rounded-[32px] p-8 sm:p-10 lg:p-12">
          <span className="status-pill mb-6">Smart farming cockpit</span>
          <h1 className="section-heading max-w-xl">
            Grow with sharper weather, scheme, and community insights in one place.
          </h1>
          <p className="section-copy max-w-xl">
            AgriSense brings local weather intelligence, practical support programs, and
            farmer-to-farmer updates into a calmer, easier dashboard.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="glass-panel-strong rounded-3xl p-5">
              <Leaf className="mb-4 h-6 w-6 text-primary-700" />
              <p className="text-sm font-semibold text-slate-900">Field-first</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Designed for quick decisions during daily farm work.
              </p>
            </div>
            <div className="glass-panel-strong rounded-3xl p-5">
              <Sparkles className="mb-4 h-6 w-6 text-amber-600" />
              <p className="text-sm font-semibold text-slate-900">Actionable AI</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                A cleaner home for upcoming predictions and disease tools.
              </p>
            </div>
            <div className="glass-panel-strong rounded-3xl p-5">
              <ShieldCheck className="mb-4 h-6 w-6 text-emerald-700" />
              <p className="text-sm font-semibold text-slate-900">Trusted support</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Track verified schemes and market opportunities with less noise.
              </p>
            </div>
          </div>
        </section>

        <section className="glass-panel rounded-[32px] p-8 sm:p-10">
          <div>
            <span className="status-pill">Welcome back</span>
            <h2 className="mt-5 text-3xl font-extrabold text-slate-900">
              Sign in to AgriSense
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              New here?{' '}
              <Link to="/register" className="font-semibold text-primary-700 hover:text-primary-800">
                Create your account
              </Link>
            </p>
          </div>
          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="email" className="field-label">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="field-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="field-label">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="field-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button type="submit" disabled={loading} className="primary-button w-full">
              <LogIn className="h-4 w-4" />
              {loading ? 'Signing in...' : 'Sign in'}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
            <p className="text-center text-xs uppercase tracking-[0.24em] text-slate-500">
              Weather-aware planning starts here
            </p>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Login;

