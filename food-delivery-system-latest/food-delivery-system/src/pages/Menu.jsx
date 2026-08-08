import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import foodItems from "../data/foodItems.json";
import FoodCard from "../components/FoodCard";
import { useCart } from "../context/CartContext";

const CATEGORIES = ["All", ...new Set(foodItems.map((item) => item.category))];

function Menu() {
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(400);
  const [sortBy, setSortBy] = useState("popularity");

  const filteredItems = useMemo(() => {
    let result = foodItems.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (selectedCategory !== "All") {
      result = result.filter((item) => item.category === selectedCategory);
    }

    result = result.filter((item) => item.price <= maxPrice);

    result = [...result].sort((a, b) => {
      if (sortBy === "popularity") return b.rating - a.rating;
      if (sortBy === "priceLowHigh") return a.price - b.price;
      if (sortBy === "priceHighLow") return b.price - a.price;
      return 0;
    });

    return result;
  }, [searchTerm, selectedCategory, maxPrice, sortBy]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-dark mb-6">Food Menu</h1>

      {/* Search bar */}
      <div className="relative mb-6">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search food items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
        />
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              selectedCategory === category
                ? "bg-brand-orange text-white border-brand-orange"
                : "bg-white text-gray-600 border-gray-200 hover:border-brand-orange"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Price + Sort controls */}
      <div className="flex flex-col sm:flex-row gap-6 mb-8 items-start sm:items-center">
        <div className="flex items-center gap-3 flex-1">
          <label className="text-sm text-gray-600 whitespace-nowrap">Max Price: ₹{maxPrice}</label>
          <input
            type="range"
            min="30"
            max="400"
            step="10"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="flex-1 accent-brand-orange"
          />
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
        >
          <option value="popularity">Sort by Popularity</option>
          <option value="priceLowHigh">Price: Low to High</option>
          <option value="priceHighLow">Price: High to Low</option>
        </select>
      </div>

      {/* Results */}
      {filteredItems.length === 0 ? (
        <p className="text-center text-gray-500 py-12">No items match your filters.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <FoodCard key={item.id} item={item} onAddToCart={addToCart} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;
