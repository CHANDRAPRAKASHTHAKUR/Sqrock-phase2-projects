import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-brand-dark text-white mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {/* Brand + short tagline */}
        <div>
          <h3 className="text-xl font-bold text-brand-orange mb-2">FoodExpress</h3>
          <p className="text-sm text-gray-300">
            Fresh food, delivered fast. Order from your favorite local restaurants
            in just a few clicks.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link to="/" className="hover:text-brand-orange">Home</Link></li>
            <li><Link to="/restaurants" className="hover:text-brand-orange">Restaurants</Link></li>
            <li><Link to="/menu" className="hover:text-brand-orange">Menu</Link></li>
          </ul>
        </div>

        {/* Contact + social */}
        <div>
          <h4 className="font-semibold mb-3">Contact Us</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-center gap-2">
              <Phone size={16} /> +91 98765 43210
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} /> support@foodexpress.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} /> Patna, Bihar, India
            </li>
          </ul>
          <div className="flex gap-4 mt-4">
            <a href="#" aria-label="Facebook" className="hover:text-brand-orange"><FaFacebook size={18} /></a>
            <a href="#" aria-label="Instagram" className="hover:text-brand-orange"><FaInstagram size={18} /></a>
            <a href="#" aria-label="Twitter" className="hover:text-brand-orange"><FaTwitter size={18} /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} FoodExpress. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
