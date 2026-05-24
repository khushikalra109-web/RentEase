import React from 'react';
import PropertyCard from '../components/PropertyCard';
import Spinner from '../components/Spinner';
import { wishlistAPI } from '../services/api';
import { showToast } from '../utils/helpers';

const Wishlist = () => {
  const [wishlist, setWishlist] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const response = await wishlistAPI.getWishlist();
      setWishlist(response.data.wishlist);
    } catch (error) {
      showToast('Failed to fetch wishlist', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromWishlist = async (propertyId) => {
    try {
      await wishlistAPI.removeFromWishlist({ propertyId });
      setWishlist(prev => ({
        ...prev,
        properties: prev.properties.filter(p => p._id !== propertyId),
      }));
      showToast('Removed from wishlist');
    } catch (error) {
      showToast('Failed to remove from wishlist', 'error');
    }
  };

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 rounded-[2rem] bg-white p-8 shadow-2xl shadow-slate-200/60">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">My Wishlist</h1>
          <p className="text-slate-600">Your saved properties are waiting for you. Review and book with confidence.</p>
        </div>

        {!wishlist || wishlist.properties.length === 0 ? (
          <div className="rounded-[2rem] bg-white p-14 text-center shadow-sm">
            <p className="text-xl text-slate-700 mb-4">Your wishlist is empty</p>
            <p className="text-slate-500">Add properties to your wishlist to save them for later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {wishlist.properties.map(property => (
              <PropertyCard
                key={property._id}
                property={property}
                isWishlisted={true}
                onToggleWishlist={() => handleRemoveFromWishlist(property._id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
