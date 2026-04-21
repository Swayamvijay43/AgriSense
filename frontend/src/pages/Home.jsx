import { CloudSun, MessageSquareText, ShieldPlus, Sprout, TrendingUp, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/FeatureCard';
import StatCard from '../components/StatCard';

const features = [
  {
    title: 'Crop Recommendation',
    description: 'Get personalized crop suggestions based on NPK, pH, temperature, humidity, rainfall, and region.',
    icon: Sprout,
    to: '/crop-recommend',
    accent: 'bg-primary-50 text-primary-700'
  },
  {
    title: 'Disease Detection',
    description: 'Upload crop images and get likely disease detection with practical treatment guidance.',
    icon: ShieldPlus,
    to: '/disease-detect',
    accent: 'bg-red-50 text-red-600'
  },
  {
    title: 'AI Chat',
    description: 'Ask crop, soil, pest, irrigation, and market questions in a practical farmer-friendly assistant.',
    icon: MessageSquareText,
    to: '/chat',
    accent: 'bg-amber-50 text-amber-700'
  },
  {
    title: 'Weather Intelligence',
    description: 'Track current weather, 5-day forecast, pest risk, and farming alerts tailored to field conditions.',
    icon: CloudSun,
    to: '/weather',
    accent: 'bg-sky-50 text-sky-700'
  },
  {
    title: 'Market Analysis',
    description: 'Review crop prices, price trends, and profit calculations before deciding when to sell.',
    icon: TrendingUp,
    to: '/market',
    accent: 'bg-emerald-50 text-emerald-700'
  },
  {
    title: 'Soil Monitoring',
    description: 'Use soil indicators and input planning to support better fertilizer timing and crop selection.',
    icon: Waves,
    to: '/crop-recommend',
    accent: 'bg-stone-100 text-stone-700'
  }
];

const Home = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="glass-panel rounded-[36px] px-8 py-12 sm:px-10 lg:px-14 lg:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary-700">Smart farming with AI</p>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h1 className="max-w-3xl text-5xl font-extrabold leading-tight text-slate-900 sm:text-6xl">
              Make smarter farming decisions before the field makes them for you.
            </h1>
            <p className="section-copy max-w-2xl">
              Crop guidance, disease screening, weather alerts, and market timing tools built into one calm workspace for modern farm planning.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/dashboard" className="primary-button">Get Started</Link>
              <Link to="/register" className="secondary-button">Create Account</Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <StatCard label="Yield Increase" value="15-20%" detail="Better planning through crop and weather intelligence." />
            <StatCard label="Water Savings" value="30%" detail="Smarter irrigation timing using local weather signals." />
            <StatCard label="Cost Reduction" value="25%" detail="More informed nutrient, disease, and selling decisions." />
          </div>
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-6">
          <h2 className="section-heading">Core capabilities</h2>
          <p className="section-copy">Six focused tools to support farm planning, crop health, and market decisions.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
