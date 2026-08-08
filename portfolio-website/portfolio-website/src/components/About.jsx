import { about, profile } from "../data/portfolioData";

function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold text-brand-dark mb-8 text-center">About Me</h2>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-4">
        <p className="text-gray-600 leading-relaxed">{about.intro}</p>
        <p className="text-gray-600 leading-relaxed">{about.goals}</p>
        <div className="flex flex-wrap gap-4 pt-4 text-sm text-gray-500">
          <span>📍 {profile.location}</span>
          <span>🎓 {about.education}</span>
        </div>
      </div>
    </section>
  );
}

export default About;
