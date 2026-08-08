import { useState, useEffect } from "react";
import { CheckCircle, Circle, ChefHat, Bike, PackageCheck } from "lucide-react";

// Since this project has no real backend/delivery partner, tracking is
// simulated: the order automatically advances through each stage after
// a delay. This demonstrates the UI/UX of order tracking as required by
// the bonus feature list, without needing a live backend connection.
const STAGES = [
  { key: "placed", label: "Order Placed", icon: CheckCircle },
  { key: "preparing", label: "Preparing", icon: ChefHat },
  { key: "outForDelivery", label: "Out for Delivery", icon: Bike },
  { key: "delivered", label: "Delivered", icon: PackageCheck },
];

// How long (ms) each stage takes before auto-advancing to the next one.
const STAGE_DURATION = 4000;

function OrderTracking() {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);

  useEffect(() => {
    // Stop advancing once we reach the final stage
    if (currentStageIndex >= STAGES.length - 1) return;

    const timer = setTimeout(() => {
      setCurrentStageIndex((prev) => prev + 1);
    }, STAGE_DURATION);

    // Cleanup prevents the timer from firing after the component unmounts
    return () => clearTimeout(timer);
  }, [currentStageIndex]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="font-semibold text-brand-dark mb-6">Track Your Order</h2>

      <div className="flex items-center justify-between">
        {STAGES.map((stage, index) => {
          const Icon = stage.icon;
          const isCompleted = index < currentStageIndex;
          const isActive = index === currentStageIndex;
          const isPending = index > currentStageIndex;

          return (
            <div key={stage.key} className="flex-1 flex flex-col items-center relative">
              {/* Connecting line between steps */}
              {index > 0 && (
                <div
                  className={`absolute top-5 right-1/2 w-full h-0.5 -z-10 ${
                    index <= currentStageIndex ? "bg-brand-orange" : "bg-gray-200"
                  }`}
                />
              )}

              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                  isCompleted
                    ? "bg-brand-orange border-brand-orange text-white"
                    : isActive
                    ? "border-brand-orange text-brand-orange animate-pulse bg-white"
                    : "border-gray-200 text-gray-300 bg-white"
                }`}
              >
                <Icon size={18} />
              </div>

              <span
                className={`text-xs mt-2 text-center ${
                  isPending ? "text-gray-400" : "text-brand-dark font-medium"
                }`}
              >
                {stage.label}
              </span>
            </div>
          );
        })}
      </div>

      <p className="text-center text-sm text-gray-500 mt-6">
        {currentStageIndex === STAGES.length - 1
          ? "🎉 Your order has been delivered. Enjoy your meal!"
          : `Estimated update in a few seconds...`}
      </p>
    </div>
  );
}

export default OrderTracking;
