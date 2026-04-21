import { useState } from 'react';
import axios from 'axios';
import { Leaf } from 'lucide-react';

const initialForm = {
  N: '',
  P: '',
  K: '',
  pH: 6.5,
  temperature: '',
  humidity: '',
  rainfall: '',
  region: 'Punjab'
};

const regions = ['Punjab', 'Haryana', 'Uttar Pradesh', 'Maharashtra', 'Karnataka', 'West Bengal', 'Tamil Nadu', 'Gujarat'];

const CropRecommend = () => {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/crop/recommend', form);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to get recommendation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="status-pill">Crop recommendation</span>
        <h1 className="mt-4 text-4xl font-extrabold text-slate-900">Find the best crop for your field conditions</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <form onSubmit={handleSubmit} className="glass-panel rounded-[30px] p-6">
          <div className="grid gap-4 md:grid-cols-2">
            {['N', 'P', 'K', 'temperature', 'humidity', 'rainfall'].map((field) => (
              <div key={field}>
                <label className="field-label">{field === 'N' || field === 'P' || field === 'K' ? field : field[0].toUpperCase() + field.slice(1)}</label>
                <input
                  type="number"
                  required
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="field-input"
                />
              </div>
            ))}
            <div className="md:col-span-2">
              <label className="field-label">pH level: {form.pH}</label>
              <input
                type="range"
                min="0"
                max="14"
                step="0.1"
                value={form.pH}
                onChange={(e) => setForm({ ...form, pH: e.target.value })}
                className="mt-4 w-full accent-primary-600"
              />
            </div>
            <div className="md:col-span-2">
              <label className="field-label">Region / State</label>
              <select className="field-input" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })}>
                {regions.map((region) => <option key={region} value={region}>{region}</option>)}
              </select>
            </div>
          </div>
          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          <button type="submit" disabled={loading} className="primary-button mt-6">
            {loading ? 'Analyzing...' : 'Get Recommendation'}
          </button>
        </form>

        <div className="glass-panel rounded-[30px] p-6">
          {!result ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center text-slate-600">
              <Leaf className="mb-4 h-10 w-10 text-primary-700" />
              Fill the form to generate a crop recommendation.
            </div>
          ) : (
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Recommended crop</p>
              <h2 className="mt-3 text-4xl font-extrabold capitalize text-slate-900">{result.crop}</h2>
              <p className="mt-4 text-lg text-primary-700">Confidence: {(result.confidence * 100).toFixed(0)}%</p>
              <p className="mt-4 text-sm text-slate-600">{result.regionFit}</p>
              <div className="mt-6 rounded-[24px] bg-white/70 p-5">
                <p className="text-sm font-semibold text-slate-900">Growing tips</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {result.tips?.map((tip) => <li key={tip}>• {tip}</li>)}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CropRecommend;
