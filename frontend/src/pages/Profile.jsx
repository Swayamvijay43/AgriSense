import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { User, Edit2, Save, X } from 'lucide-react';

const Profile = () => {
  const { user, updateUser, fetchProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    lat: '',
    lon: '',
    farmSize: '',
    soilType: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        city: user.city || '',
        lat: user.location?.lat?.toString() || '',
        lon: user.location?.lon?.toString() || '',
        farmSize: user.farmSize?.toString() || '',
        soilType: user.soilType || ''
      });
    }
  }, [user]);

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
        (error) => {
          setMessage('Could not get location. Please enter manually.');
        }
      );
    } else {
      setMessage('Geolocation is not supported by your browser.');
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      setMessage('');

      const updateData = {
        ...formData,
        location: {
          lat: parseFloat(formData.lat),
          lon: parseFloat(formData.lon)
        },
        farmSize: formData.farmSize ? parseFloat(formData.farmSize) : 0
      };

      delete updateData.lat;
      delete updateData.lon;

      const response = await axios.put('/api/auth/profile', updateData);
      updateUser(response.data);
      setIsEditing(false);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="flex items-center text-4xl font-extrabold text-slate-900">
          <User className="w-8 h-8 mr-2 text-primary-600" />
          Profile
        </h1>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="primary-button"
          >
            <Edit2 className="w-4 h-4 mr-2" />
            Edit Profile
          </button>
        )}
      </div>

      {message && (
        <div
          className={`mb-4 px-4 py-3 rounded ${
            message.includes('success')
              ? 'bg-green-50 border border-green-200 text-green-700'
              : 'bg-red-50 border border-red-200 text-red-700'
          }`}
        >
          {message}
        </div>
      )}

      <div className="glass-panel rounded-[30px] p-6">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="field-input mt-0"
                />
              ) : (
                <p className="text-gray-900">{user.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <p className="text-gray-900">{user.email}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <span className="inline-block px-3 py-1 text-sm font-medium bg-primary-100 text-primary-800 rounded">
                {user.role}
              </span>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              {isEditing ? (
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="field-input mt-0"
                />
              ) : (
                <p className="text-gray-900">{user.city}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Farm Size (acres)
              </label>
              {isEditing ? (
                <input
                  type="number"
                  step="0.1"
                  name="farmSize"
                  value={formData.farmSize}
                  onChange={handleChange}
                  className="field-input mt-0"
                />
              ) : (
                <p className="text-gray-900">{user.farmSize || 'Not specified'}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Soil Type</label>
              {isEditing ? (
                <input
                  type="text"
                  name="soilType"
                  value={formData.soilType}
                  onChange={handleChange}
                  placeholder="e.g., Clay, Sandy, Loamy"
                  className="field-input mt-0"
                />
              ) : (
                <p className="text-gray-900">{user.soilType || 'Not specified'}</p>
              )}
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Location Coordinates</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Latitude</label>
                {isEditing ? (
                  <input
                    type="number"
                    step="any"
                    name="lat"
                    value={formData.lat}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                ) : (
                  <p className="text-gray-900">{user.location?.lat || 'Not set'}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Longitude</label>
                {isEditing ? (
                  <div className="flex gap-2">
                    <input
                      type="number"
                      step="any"
                      name="lon"
                      value={formData.lon}
                      onChange={handleChange}
                    className="field-input mt-0 flex-1"
                    />
                    <button
                      type="button"
                      onClick={handleGetLocation}
                      className="secondary-button px-4"
                      title="Get current location"
                    >
                      📍
                    </button>
                  </div>
                ) : (
                  <p className="text-gray-900">{user.location?.lon || 'Not set'}</p>
                )}
              </div>
            </div>
            {isEditing && (
              <p className="mt-2 text-xs text-gray-500">
                Location is required for accurate weather data and AI predictions
              </p>
            )}
          </div>

          {isEditing && (
            <div className="flex gap-4 pt-4 border-t">
              <button
                onClick={handleSave}
                disabled={loading}
                className="primary-button disabled:opacity-50"
              >
                <Save className="w-4 h-4 mr-2" />
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setMessage('');
                  // Reset form data
                  setFormData({
                    name: user.name || '',
                    city: user.city || '',
                    lat: user.location?.lat?.toString() || '',
                    lon: user.location?.lon?.toString() || '',
                    farmSize: user.farmSize?.toString() || '',
                    soilType: user.soilType || ''
                  });
                }}
                className="secondary-button"
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

