import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import CartItem from "../components/Cart/CartItem";

function Cart() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, totalAmount } = useCart();
  const navigate = useNavigate();

  // Empty state - guides the user back to browsing instead of a dead-end blank page
  if (cartItems.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-20 text-center">
        <ShoppingBag size={48} className="mx-auto text-gray-300 mb-4" />
        <h2 className="text-xl font-semibold text-brand-dark mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <Link
          to="/menu"
          className="bg-brand-orange text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-brand-dark">Your Cart</h1>
        <button onClick={clearCart} className="text-sm text-gray-500 hover:text-red-500">
          Clear Cart
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-6">
        {cartItems.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
          />
        ))}
      </div>

      <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex justify-between text-lg font-semibold text-brand-dark mb-4">
          <span>Total Amount</span>
          <span>₹{totalAmount}</span>
        </div>
        <button
          onClick={() => navigate("/checkout")}
          className="w-full bg-brand-orange text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
