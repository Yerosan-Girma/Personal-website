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
  Copy,
  Check,
} from "lucide-react";
import { Navbar } from "../components/portfolio/Navbar";
import { AmbientField } from "../components/portfolio/AmbientField";
import { DesktopEffects } from "../components/portfolio/DesktopEffects";
import { ScrollProgress } from "../components/portfolio/ScrollProgress";
import { Footer } from "../components/portfolio/Footer";
import { SlideUp, StaggerContainer, StaggerItem } from "../components/portfolio/Reveal";
import { AnimatedCard } from "../components/portfolio/AnimatedCard";
import { AnimatedButton } from "../components/portfolio/AnimatedButton";
import { ResponsiveContainer } from "../components/portfolio/ResponsiveContainer";
import { toast } from "../components/portfolio/Toast";
import { Magnetic } from "../components/portfolio/Magnetic";
import { BeamBorder } from "../components/portfolio/BeamBorder";
import { resumeData } from "../../data/resumeData";
import { useAnyModalOpen } from "../utils/modalLock";
import { scrollToSection, scrollToTopSmooth } from "../utils/springPhysics";

const resumeSections = [
  { id: "resume-summary", label: "Summary" },
  { id: "resume-skills", label: "Skills" },
  { id: "resume-experience", label: "Experience" },
  { id: "resume-projects", label: "Projects" },
  { id: "resume-education", label: "Education" },
  { id: "resume-certifications", label: "Certificates" },
] as const;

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
  const [activeSection, setActiveSection] = useState<string>(resumeSections[0].id);
  const [emailCopied, setEmailCopied] = useState(false);
  const anyModalOpen = useAnyModalOpen();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Tall CV sections can span several screens. Track their leading edges
    // instead of requiring a fixed fraction of each section to be visible.
    const mobile = window.matchMedia("(width < 64rem)");
    const sections = resumeSections.map(({ id }) => document.getElementById(id));
    const updateSection = () => {
      if (!mobile.matches) return;
      const current = sections.filter((section) => section && section.getBoundingClientRect().top <= 164).at(-1);
      setActiveSection(current?.id ?? resumeSections[0].id);
    };
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    mobile.addEventListener("change", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      mobile.removeEventListener("change", updateSection);
    };
  }, []);

  useEffect(() => {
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setEmailCopied(true);
      toast.success("Email copied to clipboard", {
        description: personal.email,
      });
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      toast.error(`Copy unavailable — ${personal.email}`);
    }
  };

  useEffect(() => {
    const current = document.querySelector<HTMLElement>("#resume-nav [aria-current]");
    const strip = current?.parentElement;
    if (!current || !strip) return;
    const { left, right } = current.getBoundingClientRect();
    const bounds = strip.getBoundingClientRect();
    if (left < bounds.left || right > bounds.right) {
      strip.scrollBy({ left: (left + right - bounds.left - bounds.right) / 2, behavior: "instant" });
    }
  }, [activeSection]);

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

        <main id="main-content" className="page-enter flex-1 pt-22 sm:pt-24 pb-12 sm:pb-16 lg:px-2 max-w-5xl w-full mx-auto">
          {/* Header Section */}
          <ResponsiveContainer className="mb-4 sm:mb-6 lg:mb-8">
            <div className="flex flex-col lg:flex-row justify-between gap-5 sm:gap-6 items-start lg:items-center">
              {/* Personal Info */}
              <div className="flex-1 min-w-0 w-full">
                <div className="inline-flex lg:hidden items-center gap-2 px-3 py-1 rounded-full border border-border-strong bg-surface-sunken text-sm font-semibold text-foreground mb-3">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-accent-emerald" aria-hidden="true" />
                  <span>Open to opportunities</span>
                </div>
                <h1 className="text-[clamp(1.75rem,7.5vw,2.25rem)] lg:text-5xl font-display font-bold text-foreground mb-2 leading-tight">
                  {personal.fullName}
                </h1>
                <p className="text-lg sm:text-xl font-semibold text-primary mb-2 sm:mb-4 leading-snug text-balance">
                  {personal.professionalTitle}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 sm:gap-x-4 text-sm text-ink-secondary">
                  <div className="inline-flex items-center gap-1.5 min-w-0 max-[380px]:basis-full">
                    <a
                      href={`mailto:${personal.email}`}
                      className="inline-flex items-center gap-1.5 min-h-11 lg:min-h-0 hover:text-primary transition-colors [overflow-wrap:anywhere]"
                    >
                      <Mail size={16} className="shrink-0" aria-hidden="true" />
                      <span>{personal.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center justify-center size-11 lg:size-9 rounded-full border border-border bg-surface-sunken text-ink-secondary hover:border-primary/60 hover:text-primary active:scale-[0.95] transition-all cursor-pointer"
                      aria-label="Copy email address"
                    >
                      {emailCopied ? <Check size={14} className="text-accent-emerald" /> : <Copy size={14} />}
                    </button>
                  </div>
                  <span className="inline-flex items-center gap-1.5 min-h-11 lg:min-h-0">
                    <MapPin size={16} className="shrink-0" aria-hidden="true" />
                    <span>{personal.location}</span>
                  </span>
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-11 lg:min-h-0 hover:text-primary transition-colors"
                  >
                    <Github size={16} className="shrink-0" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-11 lg:min-h-0 hover:text-primary transition-colors"
                  >
                    <Linkedin size={16} className="shrink-0" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={personal.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-11 lg:min-h-0 hover:text-primary transition-colors"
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
                    aria-busy={isGeneratingPDF}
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
                <AnimatedButton
                  variant="secondary"
                  magneticStrength={0.2}
                  wrapperClassName="w-full sm:w-auto"
                  onClick={handlePrint}
                  className="w-full sm:w-auto !px-3 sm:!px-6 text-sm whitespace-nowrap"
                >
                  <Printer size={15} aria-hidden="true" />
                  <span>Print CV</span>
                </AnimatedButton>
                <AnimatedButton
                  variant="secondary"
                  magneticStrength={0.2}
                  wrapperClassName="w-full sm:w-auto"
                  onClick={handleContact}
                  className="w-full sm:w-auto !px-3 sm:!px-6 text-sm whitespace-nowrap"
                >
                  <Send size={15} aria-hidden="true" />
                  <span>Contact Me</span>
                </AnimatedButton>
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
          </ResponsiveContainer>

          {/* Sticky Quick-Jump CV Section Strip */}
          <nav
            id="resume-nav"
            aria-label="Resume sections"
            className="no-print lg:hidden px-1.5 sm:px-4 mb-5 sm:mb-7 sticky top-[72px] sm:top-20 z-30"
          >
            <div className="rounded-2xl border border-border-strong bg-surface shadow-[var(--lift-2),var(--edge-light)] px-2.5 py-2 flex items-center gap-2 overflow-x-auto scroll-px-2.5 snap-x snap-proximity">
              {resumeSections.map((sec) => {
                const isCurr = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    aria-current={isCurr ? "true" : undefined}
                    className={`min-h-11 px-3.5 rounded-full text-sm font-mono font-bold shrink-0 snap-start border transition-all active:scale-[0.96] cursor-pointer whitespace-nowrap ${
                      isCurr
                        ? "bg-[#c2410c] text-white border-[#c2410c] shadow-[0_4px_14px_-4px_color-mix(in_srgb,var(--primary)_45%,transparent)]"
                        : "bg-surface-sunken text-ink-secondary border-border hover:border-border-strong hover:text-foreground"
                    }`}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Professional Summary */}
          <div id="resume-summary" className="max-lg:scroll-mt-16 mb-6 sm:mb-8">
            <ResponsiveContainer>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-display font-bold text-foreground">
                  Professional Summary
                </h2>
              </div>
              <p className="text-base text-ink-secondary leading-relaxed max-w-4xl">
                {summary}
              </p>
            </ResponsiveContainer>
          </div>

          {/* Technical Skills */}
          <div id="resume-skills" className="max-lg:scroll-mt-16 mb-6 sm:mb-8">
            <ResponsiveContainer>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-display font-bold text-foreground">
                  Technical Skills
                </h2>
              </div>
              <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" staggerChildren={0.045}>
                {skills.map((skillCategory) => (
                  <StaggerItem key={skillCategory.category} className="h-full">
                    <AnimatedCard as="div" className="p-4 sm:p-5 h-full">
                      <h3 className="font-semibold text-foreground mb-2.5 flex items-center gap-2">
                        <Code2 size={16} className="text-primary shrink-0" />
                        <span>{skillCategory.category}</span>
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
                    </AnimatedCard>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </ResponsiveContainer>
          </div>

          {/* Experience */}
          <div id="resume-experience" className="max-lg:scroll-mt-16 mb-6 sm:mb-8">
            <ResponsiveContainer>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-display font-bold text-foreground">
                  Experience & Training
                </h2>
              </div>
              <StaggerContainer className="space-y-6">
                {experience.map((exp) => (
                  <StaggerItem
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
                    <p className="text-base lg:text-sm text-ink-secondary mb-3 leading-relaxed">
                      {exp.description}
                    </p>
                    <ul className="space-y-1.5 text-[15px] sm:text-sm text-ink-secondary list-disc pl-5 lg:pl-0 lg:list-inside">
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
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </ResponsiveContainer>
          </div>

          {/* Featured Projects */}
          <div id="resume-projects" className="max-lg:scroll-mt-16 mb-6 sm:mb-8">
            <ResponsiveContainer>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-display font-bold text-foreground">
                  Featured Projects
                </h2>
              </div>
              <StaggerContainer className="grid sm:grid-cols-2 gap-4" staggerChildren={0.05}>
                {projects.map((project) => (
                  <StaggerItem key={project.title} className="h-full">
                    <AnimatedCard className="p-4 sm:p-5 h-full flex flex-col">
                      <h3 className="font-bold text-lg lg:text-base text-foreground mb-1">
                        {project.title}
                      </h3>
                      <p className="text-base lg:text-sm text-ink-secondary mb-3 leading-relaxed">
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
                      <ul className="space-y-1 text-sm sm:text-xs text-ink-secondary list-disc pl-5 lg:pl-0 lg:list-inside mb-3">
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
                            className="text-sm lg:text-xs min-h-11 lg:min-h-0 inline-flex items-center gap-1.5 text-primary font-semibold hover:underline"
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
                            className="text-sm lg:text-xs min-h-11 lg:min-h-0 inline-flex items-center gap-1.5 text-primary font-semibold hover:underline"
                          >
                            <Github size={13} aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </AnimatedCard>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </ResponsiveContainer>
          </div>

          {/* Education */}
          <div id="resume-education" className="max-lg:scroll-mt-16 mb-6 sm:mb-8">
            <ResponsiveContainer>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-display font-bold text-foreground">
                  Education
                </h2>
              </div>
              <StaggerContainer className="space-y-4">
                {education.map((edu) => (
                  <StaggerItem
                    key={`${edu.degree}-${edu.institution}`}
                    className="flex items-start gap-3.5 sm:gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-surface-sunken border border-border flex items-center justify-center shrink-0">
                      <GraduationCap size={20} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg lg:text-base text-foreground">{edu.degree}</h3>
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
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </ResponsiveContainer>
          </div>

          {/* Certifications */}
          <div id="resume-certifications" className="max-lg:scroll-mt-16 mb-6 sm:mb-8">
            <ResponsiveContainer>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-display font-bold text-foreground">
                  Certifications
                </h2>
              </div>
              <StaggerContainer className="grid sm:grid-cols-2 gap-4" staggerChildren={0.05}>
                {certifications.map((cert) => (
                  <StaggerItem key={cert.title} className="h-full">
                    <AnimatedCard as="div" className="p-4 sm:p-5 h-full">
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
                              className="text-sm lg:text-xs min-h-11 lg:min-h-0 inline-flex items-center gap-1.5 text-primary font-semibold hover:underline mt-1"
                            >
                              <ExternalLink size={13} aria-hidden="true" />
                              <span>Verify</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </AnimatedCard>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </ResponsiveContainer>
          </div>

          {/* Soft Skills & Languages */}
          <SlideUp>
            <ResponsiveContainer className="mb-6 sm:mb-8">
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
                        <span className="text-sm lg:text-xs font-mono text-ink-muted">
                          {lang.proficiency}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ResponsiveContainer>
          </SlideUp>

          {/* Contact & Availability */}
          <SlideUp>
            <ResponsiveContainer>
              <div className="text-center">
                <h2 className="text-2xl font-display font-bold text-foreground mb-2">
                  Let's Work Together
                </h2>
                <p className="text-ink-secondary mb-6 max-w-2xl mx-auto">
                  I am open to internship opportunities, freelance projects, and
                  full-stack development roles where I can contribute to
                  meaningful software solutions.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <AnimatedButton
                    variant="primary"
                    magneticStrength={0.22}
                    wrapperClassName="w-full sm:w-auto"
                    onClick={handleContact}
                    className="w-full sm:w-auto"
                  >
                    <User size={16} aria-hidden="true" />
                    <span>Contact Me</span>
                  </AnimatedButton>
                  <AnimatedButton
                    variant="secondary"
                    magneticStrength={0.2}
                    wrapperClassName="w-full sm:w-auto"
                    onClick={handleDownloadPDF}
                    disabled={isGeneratingPDF}
                    className="w-full sm:w-auto"
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>{isGeneratingPDF ? "Generating..." : "Download CV"}</span>
                  </AnimatedButton>
                </div>
              </div>
            </ResponsiveContainer>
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
            className="hidden lg:block fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] right-3 sm:bottom-5 sm:right-5 z-30"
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
