import { About } from "../components/portfolio/About";
import { Skills } from "../components/portfolio/Skills";
import { Projects } from "../components/portfolio/Projects";
import { Experience } from "../components/portfolio/Experience";
import { Contact } from "../components/portfolio/Contact";
import { Footer } from "../components/portfolio/Footer";

export function BelowFoldPortfolio() {
  return (
    <div className="pt-5 sm:pt-7 space-y-2 sm:space-y-3">
      <div className="below-fold-defer">
        <About />
      </div>
      <div className="below-fold-defer">
        <Skills />
      </div>
      <div className="below-fold-defer">
        <Projects />
      </div>
      <div className="below-fold-defer">
        <Experience />
      </div>
      <div className="below-fold-defer">
        <Contact />
      </div>
      <Footer />
    </div>
  );
}

export default BelowFoldPortfolio;
