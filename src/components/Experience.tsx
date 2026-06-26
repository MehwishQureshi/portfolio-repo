import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, MapPin, Users } from "lucide-react";

const experiences = [

  {
    company: "Wells Fargo",
    role: "Technology Program Intern",
    period: "Jan 2026 – June 2026",
    location: "Bengaluru, India",
    type: "Internship",
    highlights: [
      "Built an MCP based solution leveraging Spring AI, to enable natural language driven API discovery & execution shifting from manual static browsing to automated workflow, reducing developer onboarding from days to hours.",
      "Contributed to the core development scrum, gaining deep exposure to Agile practices and enterprise pipeline including working on API migration tasks, shifting from a monolithic to microservices architecture.",
      "Implemented automation workflows with BDD-driven test scenarios, and handling UI testing via Selenium alongside executing full end-to-end regression testing during critical release cycles for various microservices."
    ],
  },
  {
    company: "Wells Fargo",
    role: "Software Engineering Intern",
    period: "May 2025 – July 2025",
    location: "Bengaluru, India",
    type: "Internship",
    highlights: [
      "Built PRISM, an AI assistant using FastAPI, LLM agents, and CRAG/RAG pipelines for regulatory Q&A, summarization, and translation from scanned PDFs",
      "Implemented vector storage solutions using Amazon S3 for efficient document retrieval",
      "Developed JARVIS, a Jira automation bot leveraging web scraping and GitHub Search API",
      "Automated issue resolution guidance and release notes generation",
    ],
  },
  {
    company: "Airkrit India (Formerly Edulyt India)",
    role: "Data Analyst Intern",
    period: "Jan 2024 – Feb 2024",
    location: "Remote",
    type: "Internship",
    highlights: [
      "Cleaned and analyzed large credit card transaction datasets",
      "Performed SQL-based analysis using MySQL Workbench",
      "Generated actionable insights through Excel and SQL queries",
      "Created comprehensive data reports for stakeholder review",
    ],
  },
];

const leadershipRoles = [
  {
    title: "Code2Career Club Lead",
    description:
      "Leading Placement & Training Cell initiatives, driving student engagement, coordinating career-focused activities, and mentoring peers for placement preparation.",
    timeline: "Aug 2025 – Dec 2025",
  },
  {
    title: "Contest Designer – Code2Career Club",
    description:
      "Designed and curated coding contests for the Placement & Training Cell, focusing on problem statement creation, difficulty balancing, and real-world interview relevance.",
    timeline: "Sep 2024 – May 2025",
  },
  {
    title: "Joint Secretary (Technical & Media) – Computer Science Club",
    description:
      "Handled technical operations and media responsibilities, contributed to event planning, student outreach, and managed technical and promotional activities for the club.",
    timeline: "Oct 2024 – May 2025",
  },
  {
    title: "Cultural Executive – Computer Science Club",
    description:
      "Supported cultural and technical initiatives of the club, assisted in event coordination, and contributed to creative content through design and video editing.",
    timeline: "Jan 2023 – Oct 2024",
  },
];

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">
            Experience
          </span>
          <h2 className="section-heading">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="section-subheading mx-auto">
            Building real-world solutions at industry-leading companies
          </p>
        </motion.div>

        {/* Internship Timeline */}
        <div className="relative max-w-4xl mx-auto mb-24">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-teal to-transparent" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary glow-effect-sm" />

              <div
                className={`ml-16 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                }`}
              >
                <div className="relative group">
                  {/* Decorative border */}
                  <div className="absolute -inset-1 bg-gradient-to-br from-primary/30 via-teal/30 to-cyan/30 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative bg-card/80 backdrop-blur-sm border border-border/50 p-6 rounded-xl hover:border-primary/50 transition-all duration-300">
                    {/* Corner accents */}
                    <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                          {exp.company}
                        </h3>
                        <p className="text-primary font-medium">{exp.role}</p>
                      </div>
                      <span className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/30">
                        {exp.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="text-primary mt-1.5">▹</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Leadership Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-medium mb-4 block">
            Leadership
          </span>
          <h3 className="section-heading text-3xl">
            Leadership <span className="gradient-text">Roles</span>
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {leadershipRoles.map((role, index) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="relative group"
            >
              {/* Slanted/Asymmetric Design */}
              <div className="relative bg-card/80 backdrop-blur-sm border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 overflow-hidden">
                {/* Top Accent Line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-teal to-cyan" />
                
                {/* Diagonal accent corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full" />

                {/* Content */}
                <div className="relative z-10">
                  {/* Title */}
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{role.title}</h3>

                  {/* Timeline */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <Calendar size={14} />
                    <span>{role.timeline}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {role.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
