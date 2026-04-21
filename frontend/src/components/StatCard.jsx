const StatCard = ({ label, value, detail }) => (
  <div className="glass-panel-strong rounded-[24px] p-5">
    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{label}</p>
    <p className="mt-3 text-3xl font-extrabold text-slate-900">{value}</p>
    <p className="mt-2 text-sm text-slate-600">{detail}</p>
  </div>
);

export default StatCard;
