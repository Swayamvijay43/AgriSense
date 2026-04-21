import { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, Award } from 'lucide-react';

const Schemes = () => {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSchemes();
  }, []);

  const fetchSchemes = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/schemes');
      setSchemes(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch government schemes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="status-pill">Public support</span>
        <h1 className="mt-4 flex items-center text-4xl font-extrabold text-slate-900">
          <Award className="w-8 h-8 mr-2 text-primary-600" />
          Government Schemes
        </h1>
        <p className="section-copy">
          Explore available government schemes and programs for farmers
        </p>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading schemes...</p>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </div>
      ) : schemes.length === 0 ? (
        <div className="glass-panel rounded-[30px] py-12 text-center">
          <p className="text-slate-600">No schemes available at the moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schemes.map((scheme) => (
            <div
              key={scheme._id}
              className="glass-panel flex flex-col rounded-[30px] p-6 transition hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="mb-2 text-xl font-semibold text-slate-900">
                    {scheme.title}
                  </h3>
                  <p className="text-sm text-primary-600 font-medium">
                    {scheme.ministry}
                  </p>
                </div>
              </div>

              <p className="mb-6 flex-1 text-slate-700 line-clamp-4">
                {scheme.description}
              </p>

              <a
                href={scheme.officialLink}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-button"
              >
                Apply Now
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Schemes;

