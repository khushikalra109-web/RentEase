import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import PropertyCard from '../components/PropertyCard';
import Spinner from '../components/Spinner';
import { propertyAPI, wishlistAPI } from '../services/api';
import { showToast } from '../utils/helpers';

const Home = () => {
  const [properties, setProperties] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [wishlisted, setWishlisted] = React.useState([]);

  React.useEffect(() => {
    fetchProperties();
    fetchWishlist();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await propertyAPI.getAllProperties({ limit: 6 });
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
    <div className="bg-slate-50">
      <Hero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">Featured listings</p>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">The best rental homes, carefully selected.</h2>
          <p className="mt-4 text-slate-600 text-base leading-7">
            Explore beautiful homes with flexible rentals, modern amenities, and a seamless discovery experience.
          </p>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
              {properties.map(property => (
                <PropertyCard
                  key={property._id}
                  property={property}
                  isWishlisted={wishlisted.includes(property._id)}
                  onToggleWishlist={handleToggleWishlist}
                />
              ))}
            </div>

            <div className="text-center">
              <Link
                to="/browse"
                className="inline-flex rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-500 px-8 py-3 text-white text-base font-semibold shadow-lg shadow-indigo-500/20 hover:shadow-2xl transition-all duration-300"
              >
                View All Properties
              </Link>
            </div>
          </>
        )}
      </div>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-slate-50 p-8 shadow-lg shadow-slate-200/80">
              <p className="text-4xl font-bold text-indigo-600">500+</p>
              <p className="mt-3 text-slate-600">Properties listed across premium cities.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-8 shadow-lg shadow-slate-200/80">
              <p className="text-4xl font-bold text-violet-600">10K+</p>
              <p className="mt-3 text-slate-600">Renters who found their ideal home.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-8 shadow-lg shadow-slate-200/80">
              <p className="text-4xl font-bold text-pink-500">50+</p>
              <p className="mt-3 text-slate-600">Cities covered with trusted listings.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
