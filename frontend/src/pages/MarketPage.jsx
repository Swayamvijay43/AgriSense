import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const MarketPage = () => {
  const [data, setData] = useState(null);
  const [selectedCrop, setSelectedCrop] = useState('Rice');
  const [form, setForm] = useState({ crop: 'Rice', area: '', yield: '', cost: '' });

  useEffect(() => {
    axios.get('/api/market/prices').then((response) => setData(response.data));
  }, []);

  const calculation = useMemo(() => {
    if (!data) return null;
    const price = data.prices.find((item) => item.crop === form.crop)?.price || 0;
    const yieldValue = Number(form.yield || 0);
    const costValue = Number(form.cost || 0);
    const revenue = (yieldValue / 100) * price;
    const profit = revenue - costValue;
    const margin = revenue ? (profit / revenue) * 100 : 0;
    return { revenue, profit, margin };
  }, [data, form]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="status-pill">Market & profit analysis</span>
        <h1 className="mt-4 text-4xl font-extrabold text-slate-900">Track prices, trends, and profit potential</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="glass-panel rounded-[30px] p-6">
          <div className="flex flex-wrap gap-2">
            {data?.prices.slice(0, 5).map((item) => (
              <button key={item.crop} onClick={() => setSelectedCrop(item.crop)} className={`rounded-full px-4 py-2 text-sm font-medium ${selectedCrop === item.crop ? 'bg-primary-700 text-white' : 'bg-white/70 text-slate-700'}`}>
                {item.crop}
              </button>
            ))}
          </div>
          <div className="mt-6 h-72">
            {data && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.trendSeries[selectedCrop] || []}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="price" stroke="#3B6D11" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
          <div className="mt-6 overflow-hidden rounded-[24px] border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/80 text-slate-600">
                <tr>
                  <th className="px-4 py-3">Crop</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Trend</th>
                </tr>
              </thead>
              <tbody>
                {data?.prices.map((item) => (
                  <tr key={item.crop} className="border-t border-slate-200/80 bg-white/60">
                    <td className="px-4 py-3 text-slate-900">{item.crop}</td>
                    <td className="px-4 py-3 text-slate-700">{item.price} {item.unit}</td>
                    <td className="px-4 py-3 capitalize text-slate-700">{item.trend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel rounded-[30px] p-6">
            <h2 className="text-2xl font-bold text-slate-900">Profit calculator</h2>
            <div className="mt-5 space-y-4">
              <select className="field-input" value={form.crop} onChange={(e) => setForm({ ...form, crop: e.target.value })}>
                {data?.prices.map((item) => <option key={item.crop}>{item.crop}</option>)}
              </select>
              <input className="field-input" placeholder="Area (acres)" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} />
              <input className="field-input" placeholder="Expected yield (kg)" value={form.yield} onChange={(e) => setForm({ ...form, yield: e.target.value })} />
              <input className="field-input" placeholder="Input cost (₹)" value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} />
            </div>
            {calculation && (
              <div className="mt-6 grid gap-4">
                <div className="rounded-[24px] bg-white/70 p-4"><p className="text-sm text-slate-500">Estimated revenue</p><p className="mt-2 text-2xl font-bold text-slate-900">₹{calculation.revenue.toFixed(0)}</p></div>
                <div className="rounded-[24px] bg-white/70 p-4"><p className="text-sm text-slate-500">Estimated profit</p><p className="mt-2 text-2xl font-bold text-slate-900">₹{calculation.profit.toFixed(0)}</p></div>
                <div className="rounded-[24px] bg-white/70 p-4"><p className="text-sm text-slate-500">Profit margin</p><p className="mt-2 text-2xl font-bold text-slate-900">{calculation.margin.toFixed(1)}%</p></div>
              </div>
            )}
          </div>
          <div className="glass-panel rounded-[30px] p-6">
            <h2 className="text-2xl font-bold text-slate-900">Market alert</h2>
            <p className="mt-4 rounded-[24px] bg-amber-50 p-5 text-sm leading-6 text-amber-900">{data?.alerts?.[selectedCrop] || 'Market insights will appear here.'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketPage;
