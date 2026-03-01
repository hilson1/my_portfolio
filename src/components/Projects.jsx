import { Github, ExternalLink } from "lucide-react";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";

export default function Projects() {
  const projects = [
    {
      title: "ElectroNepal",
      description:
        "Modern e-commerce platform for electronics with product filtering, cart system, and responsive UI.",
      github: "https://github.com/hilson1/mobile-ecommerce-website",
      live: "https://electronepal.com",
    },
    {
      title: "ThankYouNepalTrip",
      description:
        "Travel and tour booking website showcasing Nepal destinations with clean UI and user-friendly navigation.",
      github: "https://github.com/yourusername/thankyounepaltrip",
      live: "https://thankyounepaltrip.com",
    },
  ];

  return (
    <section id="projects" className="py-20">
      <Container>
        <SectionHeader title="Projects" subtitle="Selected recent work" />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:scale-105 transition"
            >
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>

              <p className="text-gray-400 mb-4">{project.description}</p>

              <div className="flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition"
                >
                  <Github size={16} /> Code
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600 transition"
                >
                  <ExternalLink size={16} /> Live
                </a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
