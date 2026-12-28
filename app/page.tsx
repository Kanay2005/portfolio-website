import Facts from "./components/facts";
import Footer from "./components/footer";
import Header from "./components/header";
import Experience from "./components/sections/experience";
import Projects from "./components/sections/projects";
import Research from "./components/sections/research";
import Spotlight from "./components/spotlight";

export default function Portfolio() {
  return (
    <>
      <Spotlight />
      <Header />
      <main id="content" className="mx-auto max-w-6xl space-y-28 px-6 sm:space-y-40 sm:px-10">
        <Facts />
        <Experience />
        <Projects />
        <Research />
      </main>
      <Footer />
    </>
  );
}
