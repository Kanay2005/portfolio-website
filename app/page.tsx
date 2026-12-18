import About from "./components/sections/about";
import Experience from "./components/sections/experience";
import Projects from "./components/sections/projects";
import Research from "./components/sections/research";
import Footer from "./components/footer";
import Sidebar from "./components/sidebar";

export default function Portfolio() {
  return (
    <div className="mx-auto min-h-dvh max-w-6xl px-6 md:px-12 lg:grid lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-16">
      <Sidebar />
      <main id="content" className="pb-16 pt-4 lg:py-24">
        <div className="space-y-20 lg:space-y-24">
          <About />
          <Research />
          <Experience />
          <Projects />
        </div>
        <Footer />
      </main>
    </div>
  );
}
