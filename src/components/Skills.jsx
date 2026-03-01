import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      title: "Backend",
      skills: ["PHP"],
    },
    {
      title: "Database",
      skills: ["MySQL"],
    },
  ];

  return (
    <section id="skills" className="py-20">
      <Container>
        <SectionHeader title="Skills" subtitle="Technologies I work with" />

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {skillCategories.map((category, i) => (
            <div
              key={i}
              className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:scale-105 transition duration-300"
            >
              <h3 className="text-lg font-semibold text-white mb-4 text-center">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3 justify-center">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 
                               text-blue-400 border border-blue-500/20 
                               rounded-full text-sm hover:bg-blue-500/20 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
