import Footer from "./components/footer";
import Header from "./components/header";
import Experience from "./components/sections/experience";
import Projects from "./components/sections/projects";
import Research from "./components/sections/research";

export default function Portfolio() {
  return (
    // Clipped because tilted sheets poke a few pixels past the edge on phones.
    <div className="mx-auto min-h-dvh max-w-6xl overflow-x-clip px-6 py-8 sm:px-10 sm:py-10">
      <Header />
      <main id="content" className="mt-28 space-y-28 sm:mt-36 sm:space-y-36">
        <Experience />
        <Projects />
        <Research />
      </main>
      <Footer />
    </div>
  );
}
