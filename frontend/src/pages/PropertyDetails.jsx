import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, MapPin, Phone, DollarSign, Loader } from 'lucide-react';
import { propertyAPI, bookingAPI, wishlistAPI } from '../services/api';
import { showToast, formatPrice } from '../utils/helpers';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [property, setProperty] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [isWishlisted, setIsWishlisted] = React.useState(false);
  const [bookingMessage, setBookingMessage] = React.useState('');
  const [isSubmittingBooking, setIsSubmittingBooking] = React.useState(false);
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  React.useEffect(() => {
    fetchProperty();
    if (user) {
      checkWishlist();
    }
  }, [id, user]);

  const fetchProperty = async () => {
    try {
      const response = await propertyAPI.getPropertyById(id);
      setProperty(response.data.property);
    } catch (error) {
      showToast('Failed to fetch property', 'error');
      setTimeout(() => navigate('/browse'), 2000);
    } finally {
      setLoading(false);
    }
  };

  const checkWishlist = async () => {
    try {
      const response = await wishlistAPI.checkInWishlist(id);
      setIsWishlisted(response.data.isInWishlist);
    } catch (error) {
      // Ignore
    }
  };

  const handleToggleWishlist = async () => {
    try {
      if (isWishlisted) {
        await wishlistAPI.removeFromWishlist({ propertyId: id });
        setIsWishlisted(false);
        showToast('Removed from wishlist');
      } else {
        await wishlistAPI.addToWishlist({ propertyId: id });
        setIsWishlisted(true);
        showToast('Added to wishlist');
      }
    } catch (error) {
      showToast('Please login to use wishlist', 'error');
    }
  };

  const handleSendBookingRequest = async () => {
    if (!user) {
      showToast('Please login to send booking request', 'error');
      navigate('/login');
      return;
    }

    try {
      setIsSubmittingBooking(true);
      await bookingAPI.createBooking({
        propertyId: id,
        message: bookingMessage,
      });
      showToast('Booking request sent successfully!');
      setBookingMessage('');
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to send booking request', 'error');
    } finally {
      setIsSubmittingBooking(false);
    }
  };

  if (loading) {
    return <Spinner />;
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <p className="text-xl text-slate-600">Property not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/browse')}
          className="mb-6 inline-flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-500 transition"
        >
          ← Back to Browse
        </button>

        <div className="rounded-[2rem] bg-white p-8 shadow-2xl shadow-slate-200/70">
          <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div>
              <div className="rounded-[2rem] overflow-hidden bg-slate-100 shadow-lg">
                <img
                  src={property.images?.[currentImageIndex] || property.image || 'https://via.placeholder.com/900x600'}
                  alt="Property"
                  onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/900x600'; }}
                  className="h-[420px] w-full object-cover"
                />
                <button
                  onClick={handleToggleWishlist}
                  className={`absolute top-6 right-6 inline-flex items-center justify-center rounded-full border border-white bg-white/90 p-3 text-slate-700 shadow-lg transition ${
                    isWishlisted ? 'text-pink-500' : 'hover:text-pink-500'
                  }`}
                >
                  <Heart size={24} fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>

              {property.images && property.images.length > 1 && (
                <div className="mt-5 grid grid-cols-4 gap-3">
                  {property.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`overflow-hidden rounded-3xl border-2 ${
                        idx === currentImageIndex ? 'border-indigo-600' : 'border-slate-200'
                      }`}
                    >
                      <img src={img} alt={`Thumbnail ${idx}`} className="h-24 w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h1 className="text-4xl font-bold text-slate-900">{property.title}</h1>
                    <p className="mt-3 text-slate-600 text-lg">{property.location}</p>
                  </div>
                  <span className="inline-flex rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
                    {property.propertyType}
                  </span>
                </div>
              </div>

              <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
                <div className="mb-6">
                  <p className="text-sm text-slate-500">Price</p>
                  <div className="mt-2 flex items-end gap-2">
                    <span className="text-4xl font-bold text-indigo-600">{formatPrice(property.price)}</span>
                    <span className="text-slate-500">/month</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3 text-slate-700">
                    <MapPin size={22} className="mt-1 text-indigo-600" />
                    <div>
                      <p className="text-sm text-slate-500">Location</p>
                      <p className="font-medium">{property.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-slate-700">
                    <Phone size={22} className="mt-1 text-indigo-600" />
                    <div>
                      <p className="text-sm text-slate-500">Contact</p>
                      <p className="font-medium">{property.contactNumber}</p>
                    </div>
                  </div>
                </div>

                {user && user.id !== property.owner?._id && (
                  <button
                    onClick={handleSendBookingRequest}
                    disabled={isSubmittingBooking}
                    className="mt-8 w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-500 px-5 py-3 text-white font-semibold shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmittingBooking ? (
                      <span className="inline-flex items-center gap-2">
                        <Loader size={18} className="animate-spin" /> Sending request
                      </span>
                    ) : (
                      'Send Booking Request'
                    )}
                  </button>
                )}
              </div>

              {user && user.id !== property.owner?._id && (
                <div className="rounded-3xl bg-white p-6 shadow-sm">
                  <label className="block text-sm font-medium text-slate-700 mb-3">Message to Owner (Optional)</label>
                  <textarea
                    value={bookingMessage}
                    onChange={(e) => setBookingMessage(e.target.value)}
                    placeholder="Tell the owner about yourself..."
                    rows="4"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 resize-none"
                  />
                </div>
              )}

              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-xl text-slate-900 mb-4">Property Owner</h3>
                <div className="space-y-2 text-slate-700">
                  <p><span className="font-semibold text-slate-900">Name:</span> {property.owner?.name}</p>
                  <p><span className="font-semibold text-slate-900">Email:</span> {property.owner?.email}</p>
                  <p><span className="font-semibold text-slate-900">Phone:</span> {property.owner?.phone}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">About this Property</h2>
            <p className="text-slate-600 leading-8 whitespace-pre-wrap">{property.description}</p>

            {property.amenities && property.amenities.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Amenities</h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {property.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-slate-700 shadow-sm">
                      <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
