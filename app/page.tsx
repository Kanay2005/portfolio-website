import Experience from "./components/sections/experience";
import Projects from "./components/sections/projects";
import Research from "./components/sections/research";
import Footer from "./components/footer";
import Header from "./components/header";

export default function Portfolio() {
  return (
    <div className="mx-auto min-h-dvh max-w-2xl px-6 py-16 sm:py-24">
      <Header />
      <main id="content" className="mt-16 space-y-16">
        <Research />
        <Experience />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
