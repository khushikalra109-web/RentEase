import React from 'react';
import { Heart, MapPin, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/helpers';

const PropertyCard = ({ property, isWishlisted, onToggleWishlist }) => {
  const placeholderImage = 'https://via.placeholder.com/400x300?text=No+Image';
  const imageUrl = property.images?.[0] || property.image || placeholderImage;

  if (process.env.NODE_ENV !== 'production' && !property.images?.length && !property.image) {
    console.log('PropertyCard missing image, using fallback:', property._id, property.images, property.image);
  }

  return (
    <Link to={`/property/${property._id}`} className="group">
      <div className="h-full overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
        <div className="relative overflow-hidden bg-slate-100 h-56 rounded-t-2xl">
          <img
            src={imageUrl}
            alt={property.title}
            onError={(e) => { e.currentTarget.src = placeholderImage; }}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <button
            onClick={(e) => {
              e.preventDefault();
              onToggleWishlist?.(property._id);
            }}
            className={`absolute top-4 right-4 rounded-full border border-white bg-white/90 p-2 shadow-sm transition ${
              isWishlisted ? 'text-pink-500' : 'text-slate-400 hover:text-pink-500'
            }`}
          >
            <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
          <span className="absolute left-4 top-4 rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700 shadow-sm">
            {property.propertyType}
          </span>
        </div>

        <div className="p-5">
          <h3 className="text-xl font-semibold text-slate-900 mb-2 line-clamp-1">{property.title}</h3>

          <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
            <MapPin size={16} />
            <p className="line-clamp-1">{property.location}</p>
          </div>

          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-lg">
              <DollarSign size={18} />
              <span>{formatPrice(property.price)}</span>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">/month</span>
          </div>

          <p className="text-slate-600 text-sm leading-6 line-clamp-3">{property.description}</p>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
