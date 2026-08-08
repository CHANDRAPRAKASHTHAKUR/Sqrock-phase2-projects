import { Star, Clock } from "lucide-react";

// Reusable card - used on Homepage (featured) and Restaurants listing page.
// Keeping it separate avoids duplicating this markup in two places (DRY).
function RestaurantCard({ restaurant }) {
  const { name, image, cuisine, rating, deliveryTime, isOpen } = restaurant;

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow border border-gray-100">
      <div className="relative">
        <img src={image} alt={name} className="w-full h-40 object-cover" />
        {!isOpen && (
          <span className="absolute top-2 right-2 bg-gray-800 text-white text-xs px-2 py-1 rounded">
            Closed
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg text-brand-dark">{name}</h3>
        <p className="text-sm text-gray-500">{cuisine}</p>
        <div className="flex items-center justify-between mt-3 text-sm">
          <span className="flex items-center gap-1 text-yellow-500">
            <Star size={14} fill="currentColor" /> {rating}
          </span>
          <span className="flex items-center gap-1 text-gray-500">
            <Clock size={14} /> {deliveryTime}
          </span>
        </div>
      </div>
    </div>
  );
}

export default RestaurantCard;
