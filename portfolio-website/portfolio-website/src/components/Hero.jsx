import { Download, ArrowRight } from "lucide-react";
import { profile } from "../data/portfolioData";

function Hero() {
  return (
    <section id="home" className="bg-brand-dark text-white min-h-[85vh] flex items-center">
      <div className="max-w-5xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12">
        {/* Profile image placeholder - replace with your own photo in public/ folder */}
        <div className="w-40 h-40 md:w-56 md:h-56 rounded-full bg-brand-blue/20 border-4 border-brand-blue flex items-center justify-center text-6xl font-bold text-brand-blue flex-shrink-0">
          {profile.name.charAt(0)}
        </div>

        <div className="text-center md:text-left">
          <p className="text-brand-blue font-medium mb-2">Hello, I'm</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">{profile.name}</h1>
          <p className="text-xl text-gray-300 mb-4">{profile.title}</p>
          <p className="text-gray-400 max-w-xl mb-8">{profile.bio}</p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href={profile.resumeUrl}
              download
              className="flex items-center gap-2 bg-brand-blue text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              <Download size={18} /> Download Resume
            </a>
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              View Projects <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
