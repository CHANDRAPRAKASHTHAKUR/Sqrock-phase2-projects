import { profile } from "../data/portfolioData";

function Footer() {
  return (
    <footer className="bg-brand-dark text-white text-center py-6 text-sm">
      © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.
    </footer>
  );
}

export default Footer;
