import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { propertyAPI, bookingAPI } from '../services/api';
import { showToast } from '../utils/helpers';
import { Plus } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [properties, setProperties] = React.useState([]);
  const [bookings, setBookings] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState(user?.userType === 'owner' ? 'properties' : 'bookings');

  React.useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      setLoading(true);
      if (user?.userType === 'owner') {
        const propertiesRes = await propertyAPI.getOwnerProperties();
        setProperties(propertiesRes.data.properties);
      }
      
      // Fetch bookings based on user type
      if (user?.userType === 'owner') {
        const bookingsRes = await bookingAPI.getOwnerBookings();
        setBookings(bookingsRes.data.bookings);
      } else {
        const bookingsRes = await bookingAPI.getTenantBookings();
        setBookings(bookingsRes.data.bookings);
      }
    } catch (error) {
      showToast('Failed to fetch data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProperty = async (id) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        await propertyAPI.deleteProperty(id);
        setProperties(properties.filter(p => p._id !== id));
        showToast('Property deleted successfully');
      } catch (error) {
        showToast('Failed to delete property', 'error');
      }
    }
  };

  const handleUpdateBookingStatus = async (bookingId, status) => {
    try {
      await bookingAPI.updateBookingStatus(bookingId, { status });
      setBookings(bookings.map(b =>
        b._id === bookingId ? { ...b, status } : b
      ));
      showToast(`Booking ${status} successfully`);
    } catch (error) {
      showToast('Failed to update booking', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-200/50">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
              <p className="mt-2 text-slate-600">Welcome back, {user?.name}!</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-b border-slate-200 pb-4">
          {user?.userType === 'owner' && (
            <button
              onClick={() => setActiveTab('properties')}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                activeTab === 'properties'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/15'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              My Properties
            </button>
          )}
          <button
            onClick={() => setActiveTab('bookings')}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              activeTab === 'bookings'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/15'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {user?.userType === 'owner' ? 'Booking Requests' : 'My Bookings'}
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto"></div>
          </div>
        ) : (
          <>
            {/* Properties Tab */}
            {activeTab === 'properties' && user?.userType === 'owner' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <h2 className="text-2xl font-bold text-slate-900">My Properties</h2>
                    <Link
                      to="/add-property"
                      className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-500 px-6 py-3 text-white font-semibold shadow-lg shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <Plus size={20} />
                      <span>Add Property</span>
                    </Link>
                  </div>
                </div>

                {properties.length === 0 ? (
                  <div className="rounded-[1.75rem] bg-white p-10 text-center shadow-lg shadow-slate-200/80">
                    <p className="text-slate-600 mb-4">You haven't listed any properties yet</p>
                    <Link
                      to="/add-property"
                      className="inline-flex rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-500 px-6 py-3 text-white font-semibold shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      Add Your First Property
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {properties.map(property => {
                      const imageUrl = property.images?.[0] || property.image || 'https://via.placeholder.com/400x300';
                      return (
                        <div key={property._id} className="overflow-hidden rounded-3xl bg-white shadow-lg transition hover:shadow-2xl">
                          <img
                            src={imageUrl}
                            alt={property.title}
                            onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/400x300'; }}
                            className="h-56 w-full object-cover"
                          />
                          <div className="p-6">
                          <h3 className="text-xl font-semibold text-slate-900 mb-2">{property.title}</h3>
                          <p className="text-slate-500 text-sm mb-4 line-clamp-2">{property.description}</p>
                          <div className="mb-4 flex items-center justify-between text-slate-900">
                            <span className="text-lg font-bold">₹{property.price}</span>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600">{property.propertyType}</span>
                          </div>
                          <div className="grid gap-3 sm:grid-cols-2">
                            <Link
                              to={`/edit-property/${property._id}`}
                              className="rounded-2xl bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
                            >
                              Edit
                            </Link>
                            <button
                              onClick={() => handleDeleteProperty(property._id)}
                              className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    )})}
                  </div>
                )}
              </div>
            )}

            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
              <div>
                <h2 className="text-2xl font-bold text-dark mb-6">
                  {user?.userType === 'owner' ? 'Booking Requests' : 'My Bookings'}
                </h2>

                {bookings.length === 0 ? (
                  <div className="rounded-3xl bg-slate-50 p-10 text-center text-slate-600 shadow-sm">
                    {user?.userType === 'owner'
                      ? 'No booking requests yet.'
                      : 'You have no bookings yet.'}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map(booking => (
                      <div key={booking._id} className="rounded-3xl bg-slate-50 p-6 shadow-sm transition hover:shadow-md">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-slate-900">{booking.property.title}</h3>
                            <p className="text-slate-500 text-sm">{booking.property.location}</p>
                          </div>
                          <span className={`rounded-full px-4 py-2 text-sm font-semibold ${
                            booking.status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                            booking.status === 'rejected' ? 'bg-rose-100 text-rose-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </span>
                        </div>

                        {booking.message && (
                          <div className="rounded-2xl bg-white p-4 text-slate-600 shadow-sm mb-4">
                            <p><strong className="text-slate-900">Message:</strong> {booking.message}</p>
                          </div>
                        )}

                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-sm text-slate-600 mb-4">
                          <p><span className="font-semibold text-slate-900">Price:</span> ₹{booking.property.price}/month</p>
                          {user?.userType === 'owner' && (
                            <p><span className="font-semibold text-slate-900">From:</span> {booking.tenant.name} ({booking.tenant.phone})</p>
                          )}
                        </div>

                        {user?.userType === 'owner' && booking.status === 'pending' && (
                          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                            <button
                              onClick={() => handleUpdateBookingStatus(booking._id, 'approved')}
                              className="flex-1 rounded-2xl bg-emerald-600 px-4 py-3 text-white font-semibold transition hover:bg-emerald-700"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleUpdateBookingStatus(booking._id, 'rejected')}
                              className="flex-1 rounded-2xl bg-rose-500 px-4 py-3 text-white font-semibold transition hover:bg-rose-600"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
