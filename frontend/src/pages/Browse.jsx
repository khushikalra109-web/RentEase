import React from 'react';
import PropertyCard from '../components/PropertyCard';
import Spinner from '../components/Spinner';
import { propertyAPI, wishlistAPI } from '../services/api';
import { showToast } from '../utils/helpers';

const Browse = () => {
  const [properties, setProperties] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [wishlisted, setWishlisted] = React.useState([]);

  const [filters, setFilters] = React.useState({
    location: '',
    minPrice: '',
    maxPrice: '',
    propertyType: '',
  });

  React.useEffect(() => {
    fetchProperties();
    fetchWishlist();
  }, []);

  const fetchProperties = async (appliedFilters = {}) => {
    try {
      setLoading(true);
      const response = await propertyAPI.getAllProperties(appliedFilters);
      setProperties(response.data.properties);
    } catch (error) {
      showToast('Failed to fetch properties', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchWishlist = async () => {
    try {
      const response = await wishlistAPI.getWishlist();
      setWishlisted(response.data.wishlist?.properties?.map(p => p._id) || []);
    } catch (error) {
      // User not logged in
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApplyFilters = () => {
    const appliedFilters = {};
    if (filters.location) appliedFilters.location = filters.location;
    if (filters.minPrice) appliedFilters.minPrice = filters.minPrice;
    if (filters.maxPrice) appliedFilters.maxPrice = filters.maxPrice;
    if (filters.propertyType) appliedFilters.propertyType = filters.propertyType;
    fetchProperties(appliedFilters);
  };

  const handleClearFilters = () => {
    setFilters({ location: '', minPrice: '', maxPrice: '', propertyType: '' });
    fetchProperties();
  };

  const handleToggleWishlist = async (propertyId) => {
    try {
      if (wishlisted.includes(propertyId)) {
        await wishlistAPI.removeFromWishlist({ propertyId });
        setWishlisted(wishlisted.filter(id => id !== propertyId));
        showToast('Removed from wishlist');
      } else {
        await wishlistAPI.addToWishlist({ propertyId });
        setWishlisted([...wishlisted, propertyId]);
        showToast('Added to wishlist');
      }
    } catch (error) {
      showToast('Please login to use wishlist', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 rounded-[2rem] bg-white p-8 shadow-2xl shadow-slate-200/60">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Browse Properties</h1>
              <p className="mt-3 text-slate-600 max-w-2xl">Filter listings by location, price, and property type to find the ideal rental.</p>
            </div>
            <div className="grid gap-3 sm:flex">
              <button
                onClick={handleClearFilters}
                className="rounded-2xl border border-slate-200 bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200 transition"
              >
                Clear Filters
              </button>
              <button
                onClick={handleApplyFilters}
                className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5 transition-all duration-300"
              >
                Apply Filters
              </button>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
            <aside className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Filters</h2>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={filters.location}
                    onChange={handleFilterChange}
                    placeholder="Enter location"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Min Price</label>
                    <input
                      type="number"
                      name="minPrice"
                      value={filters.minPrice}
                      onChange={handleFilterChange}
                      placeholder="Min price"
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Max Price</label>
                    <input
                      type="number"
                      name="maxPrice"
                      value={filters.maxPrice}
                      onChange={handleFilterChange}
                      placeholder="Max price"
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Type</label>
                  <select
                    name="propertyType"
                    value={filters.propertyType}
                    onChange={handleFilterChange}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  >
                    <option value="">All Types</option>
                    <option value="1BHK">1BHK</option>
                    <option value="2BHK">2BHK</option>
                    <option value="3BHK">3BHK</option>
                    <option value="PG">PG</option>
                    <option value="Studio">Studio</option>
                  </select>
                </div>
              </div>
            </aside>

            <main>
              {loading ? (
                <Spinner />
              ) : properties.length === 0 ? (
                <div className="rounded-3xl bg-white p-14 text-center shadow-sm">
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">No properties found</h3>
                  <p className="text-slate-600">Try adjusting your filters to discover more options.</p>
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                  {properties.map(property => (
                    <PropertyCard
                      key={property._id}
                      property={property}
                      isWishlisted={wishlisted.includes(property._id)}
                      onToggleWishlist={handleToggleWishlist}
                    />
                  ))}
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Browse;
