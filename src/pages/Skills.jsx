import skills from "../data/skills";
import SkillCard from "../components/SkillCard";

function Skills() {
  return (
    <section className="skills-section">
      <div className="max-w-6xl mx-auto px-6 py-16">

        <h1 className="section-title">My Skills</h1>

        <p className="section-sub">Technologies and tools I use to build modern web applications.</p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <SkillCard key={index} skill={skill} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;