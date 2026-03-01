import { Users, Target, Zap } from "lucide-react";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";

export default function About() {
  const aboutItems = [
    {
      icon: Zap,
      title: "Performance First",
      text: "Optimized, lightweight interfaces with clean and maintainable code.",
    },
    {
      icon: Target,
      title: "User-Centered",
      text: "Designing intuitive experiences that focus on usability and clarity.",
    },
    {
      icon: Users,
      title: "Collaboration",
      text: "Strong communicator who works effectively in team environments.",
    },
  ];

  return (
    <section id="about" className="py-20">
      <Container>
        <SectionHeader
          title="About Me"
          subtitle="Passionate Frontend Developer building modern web applications"
        />

        {/* Short Intro Paragraph */}
        <p className="text-gray-400 text-center max-w-3xl mx-auto mb-12">
          I specialize in building responsive, scalable, and visually engaging
          web applications using modern technologies like React and Tailwind
          CSS. My focus is on writing clean code and delivering seamless user
          experiences.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {aboutItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 hover:scale-105 transition"
              >
                <Icon size={28} className="text-blue-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400">{item.text}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
