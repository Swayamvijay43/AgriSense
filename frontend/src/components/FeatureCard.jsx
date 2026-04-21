import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeatureCard = ({ title, description, icon: Icon, to, accent = 'bg-primary-50 text-primary-700' }) => (
  <Link to={to} className="glass-panel group rounded-[28px] p-6 transition hover:-translate-y-1">
    <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${accent}`}>
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="text-xl font-bold text-slate-900">{title}</h3>
    <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-700">
      Explore
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
    </div>
  </Link>
);

export default FeatureCard;
