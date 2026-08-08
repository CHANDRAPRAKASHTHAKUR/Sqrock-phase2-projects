import { Plus } from "lucide-react";

// Reusable food item card - used on Homepage (featured items) and Menu page.
// onAddToCart is passed in as a prop so this component stays "dumb" (presentational) -
// it doesn't know HOW the cart works, it just reports the click upward.
function FoodCard({ item, onAddToCart }) {
  const { name, image, category, price, description } = item;

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow border border-gray-100 flex flex-col">
      <img src={image} alt={name} className="w-full h-36 object-cover" />
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-brand-orange font-medium uppercase tracking-wide">
          {category}
        </span>
        <h3 className="font-semibold text-brand-dark mt-1">{name}</h3>
        <p className="text-sm text-gray-500 mt-1 flex-1 line-clamp-2">{description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="font-bold text-brand-dark">₹{price}</span>
          <button
            onClick={() => onAddToCart?.(item)}
            className="flex items-center gap-1 bg-brand-orange text-white text-sm px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity"
          >
            <Plus size={16} /> Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
