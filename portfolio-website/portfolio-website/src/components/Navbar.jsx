import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

// scrollIntoView gives smooth same-page navigation between sections -
// no React Router needed since this is a single-page portfolio.
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleNavClick(id) {
    scrollToSection(id);
    setIsMenuOpen(false);
  }

  return (
    <nav className="bg-brand-dark sticky top-0 z-50 shadow-md">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <button onClick={() => scrollToSection("home")} className="text-xl font-bold text-brand-blue">
          Portfolio
        </button>

        <div className="hidden md:flex items-center gap-8 text-sm text-white">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className="hover:text-brand-blue transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-brand-dark px-6 pb-4 flex flex-col gap-4 text-sm text-white">
          {NAV_LINKS.map((link) => (
            <button key={link.id} onClick={() => handleNavClick(link.id)} className="text-left hover:text-brand-blue">
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
