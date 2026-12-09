import { LazyMotion, domAnimation, MotionConfig } from "motion/react";
import { About } from "../components/portfolio/About";
import { Skills } from "../components/portfolio/Skills";
import { Projects } from "../components/portfolio/Projects";
import { Experience } from "../components/portfolio/Experience";
import { Contact } from "../components/portfolio/Contact";
import { Footer } from "../components/portfolio/Footer";

function SectionDivider() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none" aria-hidden="true">
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </div>
  );
}

export function BelowFoldPortfolio() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <SectionDivider />
        <About />

        <SectionDivider />
        <Skills />

        <SectionDivider />
        <Projects />

        <SectionDivider />
        <Experience />

        <SectionDivider />
        <Contact />

        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}

export default BelowFoldPortfolio;
