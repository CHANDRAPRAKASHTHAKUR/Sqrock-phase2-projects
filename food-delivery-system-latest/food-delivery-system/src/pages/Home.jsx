import { Link } from "react-router-dom";
import restaurants from "../data/restaurants.json";
import foodItems from "../data/foodItems.json";
import RestaurantCard from "../components/RestaurantCard";
import FoodCard from "../components/FoodCard";
import { useCart } from "../context/CartContext";

// Categories are derived from a fixed list rather than the JSON so the
// homepage always shows a consistent set even if data changes later.
const CATEGORIES = ["Pizza", "Burgers", "Fast Food", "Desserts", "Beverages", "Healthy Meals"];

function Home() {
  const { addToCart } = useCart();

  // Show only the first 3 restaurants and first 4 food items on the
  // homepage - "featured" sections should be a curated preview, not
  // the full list (that's what the Restaurants/Menu pages are for).
  const popularRestaurants = restaurants.slice(0, 3);
  const featuredItems = foodItems.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-brand-dark text-white">
        <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Delicious food, <span className="text-brand-orange">delivered fast</span>
            </h1>
            <p className="text-gray-300 mt-4 text-lg">
              Order from your favorite local restaurants and get it delivered to your doorstep in minutes.
            </p>
            <div className="flex gap-4 mt-6">
              <Link
                to="/restaurants"
                className="bg-brand-orange text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Browse Restaurants
              </Link>
              <Link
                to="/menu"
                className="border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
              >
                View Menu
              </Link>
            </div>
          </div>
          <div className="flex-1">
            <img
              src="https://loremflickr.com/600/400/food,platter?lock=4001"
              alt="Delicious food spread"
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
        </div>
      </section>

      {/* Promotional banner */}
      <section className="bg-brand-orange/10 border-y border-brand-orange/20">
        <div className="max-w-6xl mx-auto px-6 py-4 text-center text-brand-dark font-medium">
          🎉 Flat 20% OFF on your first order! Use code <span className="font-bold">WELCOME20</span>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-brand-dark mb-6">Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              to="/menu"
              className="bg-white border border-gray-100 rounded-xl p-4 text-center shadow-sm hover:shadow-md hover:border-brand-orange transition-all"
            >
              <span className="text-sm font-medium text-brand-dark">{category}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Restaurants */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-brand-dark">Popular Restaurants</h2>
          <Link to="/restaurants" className="text-brand-orange text-sm font-medium hover:underline">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {popularRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>

      {/* Featured Food Items */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-brand-dark">Featured Items</h2>
          <Link to="/menu" className="text-brand-orange text-sm font-medium hover:underline">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredItems.map((item) => (
            <FoodCard key={item.id} item={item} onAddToCart={addToCart} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
