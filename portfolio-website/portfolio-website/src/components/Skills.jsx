import { skills } from "../data/portfolioData";

function Skills() {
  return (
    <section id="skills" className="bg-white py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-brand-dark mb-10 text-center">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-1 text-sm font-medium text-brand-dark">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                {/* Width is driven directly by data - no hardcoded percentages per skill */}
                <div
                  className="bg-brand-blue h-2.5 rounded-full transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
