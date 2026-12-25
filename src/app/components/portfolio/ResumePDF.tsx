/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Link,
} from "@react-pdf/renderer";
import type { ResumeData } from "../../../types/resume.types";

interface ResumePDFProps {
  data: ResumeData;
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#ffffff",
    padding: "30pt",
    fontFamily: "Helvetica",
  },
  header: {
    marginBottom: "20pt",
    borderBottom: "1pt solid #e5e5e5",
    paddingBottom: "15pt",
  },
  name: {
    fontSize: "24pt",
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: "4pt",
  },
  title: {
    fontSize: "12pt",
    color: "#666666",
    marginBottom: "8pt",
  },
  contact: {
    fontSize: "9pt",
    color: "#333333",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: "12pt",
  },
  section: {
    marginBottom: "16pt",
  },
  sectionTitle: {
    fontSize: "13pt",
    fontWeight: "bold",
    color: "#c2410c",
    marginBottom: "8pt",
    textTransform: "uppercase",
    letterSpacing: "0.5pt",
  },
  text: {
    fontSize: "10.5pt",
    color: "#333333",
    lineHeight: "1.5",
  },
  textSmall: {
    fontSize: "9pt",
    color: "#666666",
    lineHeight: "1.4",
  },
  entry: {
    marginBottom: "10pt",
  },
  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: "2pt",
  },
  entryTitle: {
    fontSize: "11pt",
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  entryOrg: {
    fontSize: "10pt",
    color: "#666666",
  },
  entryDate: {
    fontSize: "9pt",
    color: "#999999",
    fontFamily: "Helvetica",
  },
  skillsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: "6pt",
  },
  skillBadge: {
    backgroundColor: "#f5f5f5",
    padding: "3pt 8pt",
    borderRadius: "3pt",
    fontSize: "9pt",
    color: "#333333",
  },
  projectCard: {
    backgroundColor: "#f9f9f9",
    padding: "10pt",
    marginBottom: "8pt",
    borderRadius: "4pt",
  },
  bulletList: {
    marginLeft: "12pt",
    marginTop: "4pt",
  },
  bullet: {
    fontSize: "9pt",
    color: "#333333",
    marginBottom: "2pt",
  },
  link: {
    color: "#c2410c",
    textDecoration: "none",
  },
});

export function ResumePDF({ data }: ResumePDFProps) {
  const { personal, summary, skills, experience, projects, education, certifications, languages } = data;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>{personal.fullName}</Text>
          <Text style={styles.title}>{personal.professionalTitle}</Text>
          <View style={styles.contact}>
            <Text>{personal.email}</Text>
            <Text>·</Text>
            <Text>{personal.location}</Text>
            <Text>·</Text>
            <Link src={personal.github} style={styles.link}>
              {personal.github.replace("https://", "")}
            </Link>
            <Text>·</Text>
            <Link src={personal.linkedin} style={styles.link}>
              {personal.linkedin.replace("https://", "")}
            </Link>
            <Text>·</Text>
            <Link src={personal.portfolio} style={styles.link}>
              {personal.portfolio.replace("https://", "")}
            </Link>
          </View>
        </View>

        {/* Professional Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Professional Summary</Text>
          <Text style={styles.text}>{summary}</Text>
        </View>

        {/* Technical Skills */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Technical Skills</Text>
          {skills.map((category: any) => (
            <View key={category.category} style={{ marginBottom: "6pt" }}>
              <Text style={{ fontSize: "10pt", fontWeight: "bold", color: "#333", marginBottom: "3pt" }}>
                {category.category}:
              </Text>
              <View style={styles.skillsGrid}>
                {category.skills.map((skill: any) => (
                  <Text key={skill} style={styles.skillBadge}>
                    {skill}
                  </Text>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Experience */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experience & Training</Text>
          {experience.map((exp: any) => (
            <View key={`${exp.position}-${exp.organization}`} style={styles.entry}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryTitle}>{exp.position}</Text>
                <Text style={styles.entryDate}>{exp.period}</Text>
              </View>
              <Text style={styles.entryOrg}>
                {exp.organization}
                {exp.location ? ` · ${exp.location}` : ""}
              </Text>
              <Text style={styles.textSmall}>{exp.description}</Text>
              {exp.achievements.length > 0 && (
                <View style={styles.bulletList}>
                  {exp.achievements.map((achievement: any, i: any) => (
                    <Text key={i} style={styles.bullet}>
                      • {achievement}
                    </Text>
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Featured Projects */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Projects</Text>
          {projects.map((project: any) => (
            <View key={project.title} style={styles.projectCard}>
              <Text style={{ fontSize: "10pt", fontWeight: "bold", color: "#1a1a1a", marginBottom: "3pt" }}>
                {project.title}
              </Text>
              <Text style={styles.textSmall}>{project.description}</Text>
              <View style={[styles.skillsGrid, { marginTop: "4pt" }]}>
                {project.technologies.map((tech: any) => (
                  <Text key={tech} style={{ fontSize: "8pt", color: "#666" }}>
                    {tech}
                  </Text>
                ))}
              </View>
              {project.achievements.length > 0 && (
                <View style={styles.bulletList}>
                  {project.achievements.slice(0, 2).map((achievement: any, i: any) => (
                    <Text key={i} style={styles.bullet}>
                      • {achievement}
                    </Text>
                  ))}
                </View>
              )}
              {(project.liveDemo || project.github) && (
                <View style={{ flexDirection: "row", gap: "8pt", marginTop: "4pt" }}>
                  {project.liveDemo && (
                    <Link src={project.liveDemo} style={styles.link}>
                      <Text style={{ fontSize: "8pt" }}>Live Demo</Text>
                    </Link>
                  )}
                  {project.github && (
                    <Link src={project.github} style={styles.link}>
                      <Text style={{ fontSize: "8pt" }}>GitHub</Text>
                    </Link>
                  )}
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Education */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          {education.map((edu: any) => (
            <View key={`${edu.degree}-${edu.institution}`} style={styles.entry}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryTitle}>{edu.degree}</Text>
                <Text style={styles.entryDate}>{edu.period}</Text>
              </View>
              <Text style={styles.entryOrg}>
                {edu.institution}
                {edu.location ? ` · ${edu.location}` : ""}
              </Text>
              {edu.expectedGraduation && (
                <Text style={styles.textSmall}>Expected Graduation: {edu.expectedGraduation}</Text>
              )}
            </View>
          ))}
        </View>

        {/* Certifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Certifications</Text>
          {certifications.map((cert: any) => (
            <View key={cert.title} style={styles.entry}>
              <View style={styles.entryHeader}>
                <Text style={{ fontSize: "10pt", fontWeight: "bold", color: "#1a1a1a" }}>
                  {cert.title}
                </Text>
                <Text style={styles.entryDate}>{cert.date}</Text>
              </View>
              <Text style={styles.textSmall}>{cert.issuer}</Text>
            </View>
          ))}
        </View>

        {/* Languages */}
        {languages.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Languages</Text>
            <View style={styles.skillsGrid}>
              {languages.map((lang: any) => (
                <Text key={lang.name} style={{ fontSize: "9pt", color: "#333" }}>
                  {lang.name} ({lang.proficiency})
                </Text>
              ))}
            </View>
          </View>
        )}
      </Page>
    </Document>
  );
}
