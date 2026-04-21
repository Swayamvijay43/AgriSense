import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, Plus } from 'lucide-react';

const Marketplace = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Seeds',
    description: '',
    image: ''
  });
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchProducts();
  }, [filter]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const url = filter === 'all' ? '/api/products' : `/api/products?category=${filter}`;
      const response = await axios.get(url);
      setProducts(response.data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/products', formData);
      setFormData({ name: '', price: '', category: 'Seeds', description: '', image: '' });
      setShowForm(false);
      fetchProducts();
    } catch (error) {
      console.error('Failed to create product:', error);
    }
  };

  const categories = ['all', 'Seeds', 'Tools', 'Fertilizer'];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <span className="status-pill">Trade hub</span>
          <h1 className="mt-4 flex items-center text-4xl font-extrabold text-slate-900">
            <ShoppingCart className="w-8 h-8 mr-2 text-primary-600" />
            Marketplace
          </h1>
          <p className="section-copy mt-2">Buy and sell farming products.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="primary-button"
        >
          <Plus className="w-4 h-4 mr-2" />
          Sell Product
        </button>
      </div>

      {/* Filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === cat
                ? 'bg-primary-700 text-white shadow-md'
                : 'bg-white/70 text-slate-700 hover:bg-white'
            }`}
          >
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </div>

      {/* Create Product Form */}
      {showForm && (
        <div className="glass-panel rounded-[30px] p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">List a New Product</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Product Name</label>
                <input
                  type="text"
                  required
                  className="field-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
                <input
                  type="number"
                  required
                  step="0.01"
                  className="field-input"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <select
                  className="field-input"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="Seeds">Seeds</option>
                  <option value="Tools">Tools</option>
                  <option value="Fertilizer">Fertilizer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Image URL</label>
                <input
                  type="url"
                  className="field-input"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                className="field-input"
                rows="3"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="primary-button"
              >
                List Product
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="secondary-button"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Products Grid */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="glass-panel rounded-[30px] py-12 text-center">
          <p className="text-slate-600">No products available in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product._id} className="glass-panel overflow-hidden rounded-[30px] transition hover:-translate-y-1">
              {product.image && (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              )}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-semibold text-slate-900">{product.name}</h3>
                  <span className="px-2 py-1 text-xs font-medium bg-primary-100 text-primary-800 rounded">
                    {product.category}
                  </span>
                </div>
                <p className="text-2xl font-bold text-primary-600 mb-2">₹{product.price}</p>
                {product.description && (
                  <p className="mb-4 text-sm text-slate-600 line-clamp-2">{product.description}</p>
                )}
                <p className="text-sm text-slate-500">
                  Seller: {product.sellerId?.name || 'Unknown'} • {product.sellerId?.city || ''}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Marketplace;

