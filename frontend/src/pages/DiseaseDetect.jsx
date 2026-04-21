import { useMemo, useState } from 'react';
import axios from 'axios';
import ImageUpload from '../components/ImageUpload';

const DiseaseDetect = () => {
  const [file, setFile] = useState(null);
  const [uploadError, setUploadError] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const preview = useMemo(() => (file ? URL.createObjectURL(file) : ''), [file]);

  const handleFileSelect = (selectedFile, errorMessage = '') => {
    setFile(selectedFile);
    setUploadError(errorMessage);
    setResult(null);
  };

  const handleSubmit = async () => {
    if (!file) {
      setUploadError('Please select an image first.');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);
    setLoading(true);
    setUploadError('');

    try {
      const response = await axios.post('/api/crop/disease/detect', formData);
      setResult(response.data);
    } catch (err) {
      setUploadError(err.response?.data?.message || 'Failed to detect disease.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="status-pill">Disease detection</span>
        <h1 className="mt-4 text-4xl font-extrabold text-slate-900">Upload a crop image for disease screening</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="glass-panel rounded-[30px] p-6">
          <ImageUpload onFileSelect={handleFileSelect} preview={preview} error={uploadError} />
          <button onClick={handleSubmit} disabled={loading} className="primary-button mt-6">
            {loading ? 'Detecting...' : 'Detect Disease'}
          </button>
        </div>
        <div className="glass-panel rounded-[30px] p-6">
          {!result ? (
            <div className="flex min-h-[320px] items-center justify-center text-center text-slate-600">
              Upload a leaf or crop image to view the disease result and treatment guidance.
            </div>
          ) : (
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Detection result</p>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900">{result.disease}</h2>
              <p className="mt-3 text-lg text-primary-700">Confidence: {(result.confidence * 100).toFixed(0)}%</p>
              <div className="mt-6 rounded-[24px] bg-white/70 p-5">
                <p className="text-sm font-semibold text-slate-900">Treatment recommendation</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{result.treatment}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiseaseDetect;
