import Experience from "./components/sections/experience";
import Projects from "./components/sections/projects";
import Research from "./components/sections/research";
import Footer from "./components/footer";
import Header from "./components/header";

export default function Portfolio() {
  return (
    <div className="mx-auto min-h-dvh max-w-5xl px-6 py-10 sm:px-10 sm:py-14">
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
