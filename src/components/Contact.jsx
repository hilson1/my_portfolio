import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";

export default function Contact() {
  return (
    <section id="contact" className="py-20">
      <Container>
        <SectionHeader title="Contact" subtitle="Let's work together" />

        <form className="max-w-xl mx-auto space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg"
          />
          <textarea
            rows="5"
            placeholder="Message"
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg"
          />
          <button className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
            Send Message
          </button>
        </form>
      </Container>
    </section>
  );
}
