import { GraduationCap, Briefcase } from "lucide-react";
import { experience } from "../data/portfolioData";

function Experience() {
  return (
    <section id="experience" className="bg-white py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-brand-dark mb-10 text-center">Education & Experience</h2>

        <div className="space-y-6">
          {experience.map((item) => (
            <div key={item.id} className="flex gap-4 bg-gray-50 rounded-xl p-6 border border-gray-100">
              <div className="flex-shrink-0">
                {item.type === "Internship" ? (
                  <Briefcase className="text-brand-blue" size={24} />
                ) : (
                  <GraduationCap className="text-brand-blue" size={24} />
                )}
              </div>
              <div>
                <span className="text-xs uppercase tracking-wide text-brand-blue font-medium">{item.type}</span>
                <h3 className="font-semibold text-brand-dark">{item.title}</h3>
                <p className="text-sm text-gray-500 mb-2">{item.place} • {item.duration}</p>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
