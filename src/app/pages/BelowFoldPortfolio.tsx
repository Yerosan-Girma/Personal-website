import { About } from "../components/portfolio/About";
import { Skills } from "../components/portfolio/Skills";
import { Projects } from "../components/portfolio/Projects";
import { Experience } from "../components/portfolio/Experience";
import { Contact } from "../components/portfolio/Contact";
import { Footer } from "../components/portfolio/Footer";

interface BelowFoldPortfolioProps {
  onOpenResume: () => void;
}

export function BelowFoldPortfolio({ onOpenResume }: BelowFoldPortfolioProps) {
  return (
    <div className="pt-6 sm:pt-8">
      <About />
      <Skills />
      <Projects />
      <Experience onOpenResume={onOpenResume} />
      <Contact />
      <Footer />
    </div>
  );
}

export default BelowFoldPortfolio;
