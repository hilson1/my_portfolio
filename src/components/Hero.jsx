import { ArrowRight, Sparkles } from "lucide-react";
import Container from "./ui/Container";

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center pt-20">
      <Container className="text-center">
        <div className="flex justify-center gap-2 mb-6">
          <Sparkles size={18} className="text-blue-400" />
          <span className="text-blue-400 text-sm font-medium">
            Welcome to My Portfolio
          </span>
        </div>

        <h1 className="text-5xl lg:text-7xl font-bold mb-6">
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            FrontEnd Developer
          </span>
          <br />
          Crafting Digital Experiences
        </h1>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => scrollTo("#projects")}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center gap-2"
          >
            View My Work <ArrowRight size={18} />
          </button>
        </div>
      </Container>
    </section>
  );
}
