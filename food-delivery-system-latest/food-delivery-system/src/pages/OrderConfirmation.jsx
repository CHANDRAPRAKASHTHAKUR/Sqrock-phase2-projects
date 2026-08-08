import { useLocation, Link, Navigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import OrderTracking from "../components/OrderTracking";

function OrderConfirmation() {
  const location = useLocation();
  const order = location.state;

  // If someone lands here directly (no order data in navigation state),
  // redirect them home instead of showing a broken/empty confirmation page.
  if (!order) {
    return <Navigate to="/" replace />;
  }

  const { customer, items, total } = order;

  return (
    <div className="max-w-2xl mx-auto px-6 py-16 text-center">
      <CheckCircle size={56} className="mx-auto text-green-500 mb-4" />
      <h1 className="text-3xl font-bold text-brand-dark mb-2">Order Confirmed!</h1>
      <p className="text-gray-500 mb-8">
        Thank you, {customer.name}. Your order has been placed successfully.
      </p>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-left">
        <h2 className="font-semibold text-brand-dark mb-4">Order Details</h2>

        <div className="space-y-2 text-sm mb-4">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-gray-600">
              <span>{item.name} × {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 pt-4 flex justify-between font-semibold text-brand-dark mb-4">
          <span>Total Paid</span>
          <span>₹{total}</span>
        </div>

        <div className="border-t border-gray-100 pt-4 text-sm text-gray-500 space-y-1">
          <p><span className="font-medium text-gray-700">Delivering to:</span> {customer.address}</p>
          <p><span className="font-medium text-gray-700">Contact:</span> {customer.phone}</p>
        </div>
      </div>

      <div className="mt-6">
        <OrderTracking />
      </div>

      <Link
        to="/"
        className="inline-block mt-8 bg-brand-orange text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default OrderConfirmation;
