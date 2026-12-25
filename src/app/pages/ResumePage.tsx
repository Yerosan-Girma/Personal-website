import { useState, lazy, Suspense } from "react";
import { useNavigate } from "react-router";
import { LazyMotion, domMax, MotionConfig } from "motion/react";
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
} from "lucide-react";
import { Navbar } from "../components/portfolio/Navbar";
import { SlideUp, StaggerContainer, StaggerItem } from "../components/portfolio/Reveal";
import { Magnetic } from "../components/portfolio/Magnetic";
import { BeamBorder } from "../components/portfolio/BeamBorder";
import { resumeData } from "../../data/resumeData";

// Lazy load PDF generator
const PDFDownloader = lazy(() =>
  import("../components/portfolio/PDFDownloader").then((m) => ({
    default: m.PDFDownloader,
  }))
);

export function ResumePage() {
  const navigate = useNavigate();
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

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
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-background text-foreground" id="resume-content">
          <Navbar />

          <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            {/* Header Section */}
            <SlideUp>
              <div className="section-frame mb-8">
                <div className="flex flex-col lg:flex-row justify-between gap-6 items-start lg:items-center">
                  {/* Personal Info */}
                  <div className="flex-1">
                    <h1 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-2">
                      {personal.fullName}
                    </h1>
                    <p className="text-lg sm:text-xl font-semibold text-primary mb-4">
                      {personal.professionalTitle}
                    </p>
                    <div className="flex flex-wrap gap-3 text-sm text-ink-secondary">
                      <a
                        href={`mailto:${personal.email}`}
                        className="flex items-center gap-1.5 hover:text-primary transition-colors"
                      >
                        <Mail size={16} />
                        {personal.email}
                      </a>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={16} />
                        {personal.location}
                      </span>
                      <a
                        href={personal.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 hover:text-primary transition-colors"
                      >
                        <Github size={16} />
                        GitHub
                      </a>
                      <a
                        href={personal.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 hover:text-primary transition-colors"
                      >
                        <Linkedin size={16} />
                        LinkedIn
                      </a>
                      <a
                        href={personal.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 hover:text-primary transition-colors"
                      >
                        <Globe size={16} />
                        Portfolio
                      </a>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <Magnetic strength={0.22}>
                      <button
                        type="button"
                        onClick={handleDownloadPDF}
                        disabled={isGeneratingPDF}
                        className="btn-primary relative overflow-hidden"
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
                          <Download size={16} />
                          {isGeneratingPDF ? "Generating..." : "Download PDF"}
                        </span>
                      </button>
                    </Magnetic>
                    <Magnetic strength={0.2}>
                      <button
                        type="button"
                        onClick={handlePrint}
                        className="btn-secondary"
                      >
                        <Printer size={16} />
                        <span>Print CV</span>
                      </button>
                    </Magnetic>
                    <Magnetic strength={0.2}>
                      <button
                        type="button"
                        onClick={handleContact}
                        className="btn-secondary"
                      >
                        <Send size={16} />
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
            <SlideUp delay={60}>
              <div className="section-frame mb-8">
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
            <SlideUp delay={100}>
              <div className="section-frame mb-8">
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
                              className="px-2 py-0.5 rounded-full bg-surface border border-border text-xs font-medium text-ink-secondary"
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
            <SlideUp delay={140}>
              <div className="section-frame mb-8">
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
                      className="relative pl-6 border-l-2 border-border"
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
                      <p className="text-sm text-ink-secondary mb-3">
                        {exp.description}
                      </p>
                      <ul className="space-y-1.5 text-sm text-ink-secondary list-disc list-inside">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i}>{achievement}</li>
                        ))}
                      </ul>
                      {exp.technologies && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-full bg-surface-sunken border border-border text-xs font-medium text-ink-secondary"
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
            <SlideUp delay={180}>
              <div className="section-frame mb-8">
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
                      className="p-4 rounded-xl bg-surface-sunken border border-border hover:border-primary/50 transition-colors"
                    >
                      <h3 className="font-bold text-foreground mb-1">
                        {project.title}
                      </h3>
                      <p className="text-sm text-ink-secondary mb-3 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-full bg-surface border border-border text-xs font-medium text-ink-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <ul className="space-y-1 text-xs text-ink-secondary list-disc list-inside mb-3">
                        {project.achievements.slice(0, 2).map((achievement, i) => (
                          <li key={i}>{achievement}</li>
                        ))}
                      </ul>
                      <div className="flex gap-2">
                        {project.liveDemo && (
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs flex items-center gap-1 text-primary hover:underline"
                          >
                            <ExternalLink size={12} />
                            Live Demo
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs flex items-center gap-1 text-primary hover:underline"
                          >
                            <Github size={12} />
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SlideUp>

            {/* Education */}
            <SlideUp delay={220}>
              <div className="section-frame mb-8">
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
                      className="flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl bg-surface-sunken border border-border flex items-center justify-center shrink-0">
                        <GraduationCap size={20} className="text-primary" />
                      </div>
                      <div className="flex-1">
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
                            <p className="text-xs text-ink-muted mb-1">Relevant Coursework:</p>
                            <div className="flex flex-wrap gap-1.5">
                              {edu.coursework.map((course) => (
                                <span
                                  key={course}
                                  className="px-2 py-0.5 rounded-full bg-surface border border-border text-xs font-medium text-ink-secondary"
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
            <SlideUp delay={260}>
              <div className="section-frame mb-8">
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
                        <div className="flex-1">
                          <h3 className="font-bold text-foreground text-sm mb-1">
                            {cert.title}
                          </h3>
                          <p className="text-xs text-ink-secondary mb-1">{cert.issuer}</p>
                          <p className="text-xs text-ink-muted font-mono">{cert.date}</p>
                          {cert.verificationUrl && (
                            <a
                              href={cert.verificationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs flex items-center gap-1 text-primary hover:underline mt-2"
                            >
                              <ExternalLink size={12} />
                              Verify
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
            <SlideUp delay={300}>
              <div className="section-frame mb-8">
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
            <SlideUp delay={340}>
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
                  <Magnetic strength={0.22}>
                    <button
                      type="button"
                      onClick={handleContact}
                      className="btn-primary"
                    >
                      <User size={16} />
                      <span>Contact Me</span>
                    </button>
                  </Magnetic>
                  <Magnetic strength={0.2}>
                    <button
                      type="button"
                      onClick={handleDownloadPDF}
                      disabled={isGeneratingPDF}
                      className="btn-secondary"
                    >
                      <Download size={16} />
                      <span>Download CV</span>
                    </button>
                  </Magnetic>
                </div>
              </div>
            </SlideUp>
          </main>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default ResumePage;
