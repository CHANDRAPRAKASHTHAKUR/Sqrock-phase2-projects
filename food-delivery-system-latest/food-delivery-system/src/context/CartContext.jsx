import { createContext, useContext, useState, useMemo } from "react";

// Context API is used here instead of prop-drilling because cart data is needed
// in many unrelated places at once: Navbar (badge count), Menu/Home (add button),
// Cart page (full list), Checkout (order summary). Passing it through props
// would mean threading it through components that don't otherwise need it.
const CartContext = createContext(null);

export function CartProvider({ children }) {
  // Each cart item = { ...foodItem, quantity }
  const [cartItems, setCartItems] = useState([]);

  function addToCart(item) {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        // Item already in cart - just bump the quantity
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      // New item - add with quantity 1
      return [...prev, { ...item, quantity: 1 }];
    });
  }

  function removeFromCart(itemId) {
    setCartItems((prev) => prev.filter((i) => i.id !== itemId));
  }

  function updateQuantity(itemId, quantity) {
    if (quantity < 1) {
      removeFromCart(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, quantity } : i))
    );
  }

  function clearCart() {
    setCartItems([]);
  }

  // useMemo avoids recalculating these on every render - only recompute
  // when cartItems actually changes.
  const totalItems = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.quantity, 0),
    [cartItems]
  );

  const totalAmount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [cartItems]
  );

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalAmount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Custom hook - lets components do `const { cartItems } = useCart()`
// instead of importing useContext + CartContext everywhere.
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
