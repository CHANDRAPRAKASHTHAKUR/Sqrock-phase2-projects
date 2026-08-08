import { Minus, Plus, Trash2 } from "lucide-react";

// One row in the cart list. Receives handlers as props rather than
// calling useCart() directly - keeps this component reusable/testable
// independent of where the cart data comes from.
function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-100">
      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />

      <div className="flex-1">
        <h4 className="font-medium text-brand-dark">{item.name}</h4>
        <p className="text-sm text-gray-500">₹{item.price} each</p>
      </div>

      {/* Quantity controls */}
      <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-2 py-1">
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          className="text-gray-500 hover:text-brand-orange"
          aria-label="Decrease quantity"
        >
          <Minus size={16} />
        </button>
        <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className="text-gray-500 hover:text-brand-orange"
          aria-label="Increase quantity"
        >
          <Plus size={16} />
        </button>
      </div>

      <span className="w-20 text-right font-semibold text-brand-dark">
        ₹{item.price * item.quantity}
      </span>

      <button
        onClick={() => onRemove(item.id)}
        className="text-gray-400 hover:text-red-500"
        aria-label="Remove item"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}

export default CartItem;
