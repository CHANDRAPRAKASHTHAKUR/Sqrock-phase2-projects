import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import restaurants from "../data/restaurants.json";
import RestaurantCard from "../components/RestaurantCard";

// Cuisines list is derived from the actual data so it always stays in sync -
// if a new restaurant with a new cuisine is added to the JSON, it shows up
// here automatically without editing this file.
const CUISINES = ["All", ...new Set(restaurants.map((r) => r.cuisine))];

function Restaurants() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [sortBy, setSortBy] = useState("rating");

  // useMemo recalculates the filtered list only when a dependency changes,
  // not on every render - avoids redundant filtering work.
  const filteredRestaurants = useMemo(() => {
    let result = restaurants.filter((r) =>
      r.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (selectedCuisine !== "All") {
      result = result.filter((r) => r.cuisine === selectedCuisine);
    }

    // Sort without mutating the original filtered array
    result = [...result].sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });

    return result;
  }, [searchTerm, selectedCuisine, sortBy]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-dark mb-6">All Restaurants</h1>

      {/* Search + Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search restaurants..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
        </div>

        <select
          value={selectedCuisine}
          onChange={(e) => setSelectedCuisine(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-orange"
        >
          {CUISINES.map((cuisine) => (
            <option key={cuisine} value={cuisine}>{cuisine}</option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-orange"
        >
          <option value="rating">Sort by Rating</option>
          <option value="name">Sort by Name</option>
        </select>
      </div>

      {/* Results */}
      {filteredRestaurants.length === 0 ? (
        <p className="text-center text-gray-500 py-12">No restaurants match your search.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Restaurants;
