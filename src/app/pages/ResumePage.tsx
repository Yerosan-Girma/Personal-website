import { useState, useEffect, lazy, Suspense } from "react";
import { useNavigate } from "react-router";
import { AnimatePresence, m } from "motion/react";
import {
  Mail,
  Github,
  Linkedin,
  Globe,
  Download,
  Printer,
  GraduationCap,
  Award,
  Code2,
  ExternalLink,
  MapPin,
  Send,
  Languages,
  Lightbulb,
  User,
  ArrowUp,
} from "lucide-react";
import { Navbar } from "../components/portfolio/Navbar";
import { AmbientField } from "../components/portfolio/AmbientField";
import { DesktopEffects } from "../components/portfolio/DesktopEffects";
import { ScrollProgress } from "../components/portfolio/ScrollProgress";
import { Footer } from "../components/portfolio/Footer";
import { SlideUp, StaggerContainer, StaggerItem } from "../components/portfolio/Reveal";
import { Magnetic } from "../components/portfolio/Magnetic";
import { BeamBorder } from "../components/portfolio/BeamBorder";
import { resumeData } from "../../data/resumeData";
import { useAnyModalOpen } from "../utils/modalLock";
import { scrollToTopSmooth } from "../utils/springPhysics";

// Lazy load PDF generator and Command Palette
const PDFDownloader = lazy(() =>
  import("../components/portfolio/PDFDownloader").then((m) => ({
    default: m.PDFDownloader,
  }))
);
const CommandPalette = lazy(() =>
  import("../components/portfolio/CommandPalette").then((m) => ({
    default: m.CommandPalette,
  }))
);

export function ResumePage() {
  const navigate = useNavigate();
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const anyModalOpen = useAnyModalOpen();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    const prevTitle = document.title;
    document.title = "Resume / CV — Yerosan Girma";
    return () => {
      document.title = prevTitle;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const {
    personal,
    summary,
    skills,
    experience,
    projects,
    education,
    certifications,
    languages,
    softSkills,
  } = resumeData;

  const handleContact = () => {
    navigate("/#contact");
  };

  const handleDownloadPDF = () => {
    setIsGeneratingPDF(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="isolate min-h-screen bg-background text-foreground relative flex flex-col" id="resume-content">
      <DesktopEffects paused={anyModalOpen} />
      <AmbientField />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-primary focus:text-primary-foreground focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <ScrollProgress />

      <div className="relative z-[2] flex-1 flex flex-col">
        <Navbar onOpenCommand={() => setCommandOpen(true)} />

        <main id="main-content" className="flex-1 pt-22 sm:pt-24 pb-10 sm:pb-16 px-1.5 sm:px-6 lg:px-8 max-w-5xl w-full mx-auto">
          {/* Header Section */}
          <SlideUp immediate>
            <div className="section-frame mb-6 sm:mb-8">
              <div className="flex flex-col lg:flex-row justify-between gap-5 sm:gap-6 items-start lg:items-center">
                {/* Personal Info */}
                <div className="flex-1 min-w-0">
                  <h1 className="text-[28px] sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-2 leading-tight">
                    {personal.fullName}
                  </h1>
                  <p className="text-base sm:text-xl font-semibold text-primary mb-3 sm:mb-4 leading-snug">
                    {personal.professionalTitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-secondary">
                    <a
                      href={`mailto:${personal.email}`}
                      className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 hover:text-primary transition-colors break-all"
                    >
                      <Mail size={16} className="shrink-0" aria-hidden="true" />
                      <span>{personal.email}</span>
                    </a>
                    <span className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0">
                      <MapPin size={16} className="shrink-0" aria-hidden="true" />
                      <span>{personal.location}</span>
                    </span>
                    <a
                      href={personal.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 hover:text-primary transition-colors"
                    >
                      <Github size={16} className="shrink-0" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 hover:text-primary transition-colors"
                    >
                      <Linkedin size={16} className="shrink-0" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={personal.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 hover:text-primary transition-colors"
                    >
                      <Globe size={16} className="shrink-0" aria-hidden="true" />
                      <span>Portfolio</span>
                    </a>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 w-full lg:w-auto">
                  <Magnetic strength={0.22} className="col-span-2 sm:col-span-1 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleDownloadPDF}
                      disabled={isGeneratingPDF}
                      className="btn-primary relative overflow-hidden w-full sm:w-auto whitespace-nowrap"
                    >
                      <BeamBorder
                        colorFrom="#fff0e8"
                        colorTo="var(--primary)"
                        duration={4.5}
                        thickness={2}
                        arc={130}
                        radius={999}
                        className="z-10 opacity-85"
                      />
                      <span className="relative z-20 flex items-center gap-2">
                        <Download size={16} aria-hidden="true" />
                        <span>{isGeneratingPDF ? "Generating..." : "Download PDF"}</span>
                      </span>
                    </button>
                  </Magnetic>
                  <Magnetic strength={0.2} className="w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handlePrint}
                      className="btn-secondary w-full sm:w-auto !px-3 sm:!px-6 text-sm whitespace-nowrap"
                    >
                      <Printer size={15} aria-hidden="true" />
                      <span>Print CV</span>
                    </button>
                  </Magnetic>
                  <Magnetic strength={0.2} className="w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleContact}
                      className="btn-secondary w-full sm:w-auto !px-3 sm:!px-6 text-sm whitespace-nowrap"
                    >
                      <Send size={15} aria-hidden="true" />
                      <span>Contact Me</span>
                    </button>
                  </Magnetic>
                </div>
              </div>

              {isGeneratingPDF && (
                <Suspense fallback={null}>
                  <PDFDownloader
                    data={resumeData}
                    onComplete={() => setIsGeneratingPDF(false)}
                  />
                </Suspense>
              )}
            </div>
          </SlideUp>

          {/* Professional Summary */}
          <SlideUp delay={40}>
            <div className="section-frame mb-6 sm:mb-8">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-display font-bold text-foreground">
                  Professional Summary
                </h2>
              </div>
              <p className="text-base text-ink-secondary leading-relaxed max-w-4xl">
                {summary}
              </p>
            </div>
          </SlideUp>

          {/* Technical Skills */}
          <SlideUp>
            <div className="section-frame mb-6 sm:mb-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-display font-bold text-foreground">
                  Technical Skills
                </h2>
              </div>
              <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {skills.map((skillCategory) => (
                  <StaggerItem key={skillCategory.category}>
                    <div className="p-4 rounded-xl bg-surface-sunken border border-border">
                      <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                        <Code2 size={16} className="text-primary" />
                        {skillCategory.category}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {skillCategory.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-full bg-surface border border-border text-sm sm:text-xs font-medium text-ink-secondary"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </SlideUp>

          {/* Experience */}
          <SlideUp>
            <div className="section-frame mb-6 sm:mb-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-display font-bold text-foreground">
                  Experience & Training
                </h2>
              </div>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div
                    key={`${exp.position}-${exp.organization}`}
                    className="relative pl-5 sm:pl-6 border-l-2 border-border"
                  >
                    <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-[9px]" />
                    <div className="mb-2">
                      <h3 className="text-lg font-bold text-foreground">
                        {exp.position}
                      </h3>
                      <p className="text-primary font-medium">
                        {exp.organization}
                        {exp.location && ` · ${exp.location}`}
                      </p>
                      <p className="text-sm text-ink-muted font-mono mt-1">
                        {exp.period}
                      </p>
                    </div>
                    <p className="text-base sm:text-sm text-ink-secondary mb-3 leading-relaxed">
                      {exp.description}
                    </p>
                    <ul className="space-y-1.5 text-[15px] sm:text-sm text-ink-secondary list-disc list-inside">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                    {exp.technologies && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-full bg-surface-sunken border border-border text-sm sm:text-xs font-medium text-ink-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </SlideUp>

          {/* Featured Projects */}
          <SlideUp>
            <div className="section-frame mb-6 sm:mb-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-display font-bold text-foreground">
                  Featured Projects
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {projects.map((project) => (
                  <div
                    key={project.title}
                    className="p-4 rounded-xl bg-surface-sunken border border-border hover:border-primary/50 transition-colors flex flex-col"
                  >
                    <h3 className="font-bold text-foreground mb-1">
                      {project.title}
                    </h3>
                    <p className="text-base sm:text-sm text-ink-secondary mb-3 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full bg-surface border border-border text-sm sm:text-xs font-medium text-ink-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <ul className="space-y-1 text-sm sm:text-xs text-ink-secondary list-disc list-inside mb-3">
                      {project.achievements.slice(0, 2).map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-3 pt-1">
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm sm:text-xs min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 text-primary font-semibold hover:underline"
                        >
                          <ExternalLink size={13} aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm sm:text-xs min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 text-primary font-semibold hover:underline"
                        >
                          <Github size={13} aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SlideUp>

          {/* Education */}
          <SlideUp>
            <div className="section-frame mb-6 sm:mb-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-display font-bold text-foreground">
                  Education
                </h2>
              </div>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={`${edu.degree}-${edu.institution}`}
                    className="flex items-start gap-3.5 sm:gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-surface-sunken border border-border flex items-center justify-center shrink-0">
                      <GraduationCap size={20} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-foreground">{edu.degree}</h3>
                      <p className="text-primary font-medium">
                        {edu.institution}
                        {edu.location && ` · ${edu.location}`}
                      </p>
                      <p className="text-sm text-ink-muted font-mono mt-1">
                        {edu.period}
                        {edu.expectedGraduation && ` · Expected ${edu.expectedGraduation}`}
                      </p>
                      {edu.coursework && (
                        <div className="mt-2">
                          <p className="text-sm sm:text-xs text-ink-muted mb-1.5">Relevant Coursework:</p>
                          <div className="flex flex-wrap gap-1.5">
                            {edu.coursework.map((course) => (
                              <span
                                key={course}
                                className="px-2.5 py-1 rounded-full bg-surface border border-border text-sm sm:text-xs font-medium text-ink-secondary"
                              >
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SlideUp>

          {/* Certifications */}
          <SlideUp>
            <div className="section-frame mb-6 sm:mb-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-display font-bold text-foreground">
                  Certifications
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-4 rounded-xl bg-surface-sunken border border-border"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center shrink-0">
                        <Award size={20} className="text-accent-emerald" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-foreground text-base sm:text-sm mb-1">
                          {cert.title}
                        </h3>
                        <p className="text-sm sm:text-xs text-ink-secondary mb-1">{cert.issuer}</p>
                        <p className="text-sm sm:text-xs text-ink-muted font-mono">{cert.date}</p>
                        {cert.verificationUrl && (
                          <a
                            href={cert.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm sm:text-xs min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 text-primary font-semibold hover:underline mt-1"
                          >
                            <ExternalLink size={13} aria-hidden="true" />
                            <span>Verify</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SlideUp>

          {/* Soft Skills & Languages */}
          <SlideUp>
            <div className="section-frame mb-6 sm:mb-8">
              <div className="grid sm:grid-cols-2 gap-6">
                {/* Soft Skills */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb size={20} className="text-primary" />
                    <h2 className="text-lg font-display font-bold text-foreground">
                      Soft Skills
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {softSkills.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-3 py-1.5 rounded-full bg-surface-sunken border border-border text-sm font-medium text-ink-secondary"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Languages */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Languages size={20} className="text-primary" />
                    <h2 className="text-lg font-display font-bold text-foreground">
                      Languages
                    </h2>
                  </div>
                  <div className="space-y-2">
                    {languages.map((lang) => (
                      <div
                        key={lang.name}
                        className="flex justify-between items-center"
                      >
                        <span className="text-sm text-ink-secondary">{lang.name}</span>
                        <span className="text-xs font-mono text-ink-muted">
                          {lang.proficiency}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SlideUp>

          {/* Contact & Availability */}
          <SlideUp>
            <div className="section-frame text-center">
              <h2 className="text-2xl font-display font-bold text-foreground mb-2">
                Let's Work Together
              </h2>
              <p className="text-ink-secondary mb-6 max-w-2xl mx-auto">
                I am open to internship opportunities, freelance projects, and
                full-stack development roles where I can contribute to
                meaningful software solutions.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Magnetic strength={0.22} className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleContact}
                    className="btn-primary w-full sm:w-auto"
                  >
                    <User size={16} aria-hidden="true" />
                    <span>Contact Me</span>
                  </button>
                </Magnetic>
                <Magnetic strength={0.2} className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleDownloadPDF}
                    disabled={isGeneratingPDF}
                    className="btn-secondary w-full sm:w-auto"
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>{isGeneratingPDF ? "Generating..." : "Download CV"}</span>
                  </button>
                </Magnetic>
              </div>
            </div>
          </SlideUp>
        </main>

        <Footer />
      </div>

      {commandOpen && (
        <Suspense fallback={null}>
          <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
        </Suspense>
      )}

      <AnimatePresence>
        {showTop && !anyModalOpen && (
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] right-3 sm:bottom-5 sm:right-5 z-30"
          >
            <Magnetic strength={0.26}>
              <button
                type="button"
                onClick={scrollToTopSmooth}
                className="w-11 h-11 rounded-full bg-[#c2410c] hover:bg-[#9a3412] text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
                aria-label="Back to top"
              >
                <ArrowUp size={16} strokeWidth={2.5} aria-hidden="true" />
              </button>
            </Magnetic>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ResumePage;
