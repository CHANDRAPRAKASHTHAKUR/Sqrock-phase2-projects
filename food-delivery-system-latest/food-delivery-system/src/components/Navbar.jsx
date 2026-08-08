import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";

// Central list of nav links - single source of truth so both the
// desktop menu and mobile menu render from the same array (DRY principle)
const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Restaurants", path: "/restaurants" },
  { label: "Menu", path: "/menu" },
];

function Navbar() {
  // Tracks whether the mobile hamburger menu is open
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems } = useCart();

  // Reusable className function for NavLink - React Router passes
  // { isActive } automatically so we don't need to track the current
  // route ourselves.
  const linkClasses = ({ isActive }) =>
    `transition-colors hover:text-brand-orange ${
      isActive ? "text-brand-orange font-semibold" : "text-white"
    }`;

  return (
    <nav className="bg-brand-dark sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="text-2xl font-bold text-brand-orange">
          FoodExpress
        </NavLink>

        {/* Desktop nav links - hidden on small screens */}
        <div className="hidden md:flex items-center gap-8 text-sm">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClasses}>
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right side: cart icon + mobile menu toggle */}
        <div className="flex items-center gap-4">
          {/* Cart icon - functional badge count added in Milestone 8 */}
          <NavLink to="/cart" className="relative text-white hover:text-brand-orange transition-colors">
            <ShoppingCart size={22} />
            {/* Only show badge when cart has items */}
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-orange text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </NavLink>

          {/* Hamburger button - only visible on mobile */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu - only rendered when isMenuOpen is true */}
      {isMenuOpen && (
        <div className="md:hidden bg-brand-dark px-4 pb-4 flex flex-col gap-4 text-sm">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={linkClasses}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
