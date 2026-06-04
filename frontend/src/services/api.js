import axios from 'axios';

// Production + Development API URL
const API_URL =
  import.meta.env.VITE_API_URL ||
  'https://rentease-hn4h.onrender.com/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

// Property APIs
export const propertyAPI = {
  getAllProperties: (filters = {}) =>
    api.get('/properties', { params: filters }),

  getPropertyById: (id) =>
    api.get(`/properties/${id}`),

  addProperty: (data) =>
    api.post('/properties', data),

  editProperty: (id, data) =>
    api.put(`/properties/${id}`, data),

  deleteProperty: (id) =>
    api.delete(`/properties/${id}`),

  getOwnerProperties: () =>
    api.get('/properties/owner/my-properties'),
};

// Booking APIs
export const bookingAPI = {
  createBooking: (data) =>
    api.post('/bookings', data),

  getOwnerBookings: () =>
    api.get('/bookings/owner'),

  getTenantBookings: () =>
    api.get('/bookings/tenant'),

  updateBookingStatus: (id, data) =>
    api.put(`/bookings/${id}`, data),

  deleteBooking: (id) =>
    api.delete(`/bookings/${id}`),
};

// Wishlist APIs
export const wishlistAPI = {
  getWishlist: () =>
    api.get('/wishlist'),

  addToWishlist: (data) =>
    api.post('/wishlist/add', data),

  removeFromWishlist: (data) =>
    api.post('/wishlist/remove', data),

  checkInWishlist: (propertyId) =>
    api.get(`/wishlist/check/${propertyId}`),
};

export default api;