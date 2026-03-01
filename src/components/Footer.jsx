import Container from "./ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-6">
      <Container className="text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} All right Reserved - HILSON SHRESTHA
      </Container>
    </footer>
  );
}
