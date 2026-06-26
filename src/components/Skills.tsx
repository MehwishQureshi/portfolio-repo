import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, Wrench, Brain } from "lucide-react";

const skillCategories = [
  {
    title: "Core Computer Science",
    icon: Brain,
    skills: [
      "Data Structures",
      "Algorithms",
      "OOPS",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Java", "C/C++", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Development & AI",
    icon: Database,
    skills: [
      "Spring Framework",
      "Spring Boot",
      "Spring AI",
      "MCP",
      "React.js",
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "BDD",
      "MongoDB",
      "PostgreSQL",
      "HTML/CSS",
      "Tailwind CSS",
      "Bootstrap",
      "Streamlit",
    ],
  },

  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "IntelliJ IDEA",
      "Postman",
      "Selenium",
      "Splunk",
      "CI/CD",
      "NumPy",
      "Pandas",
      "OpenCV",
      "Scikit-learn",
    ],
  },
];

const softSkills = [
  "Communication",
  "Leadership",
  "Time Management",
  "Public Speaking",
  "Problem Solving",
  "Team Collaboration",
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">Skills</span>
          <h2 className="section-heading">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-subheading mx-auto">
            A comprehensive toolkit for building modern software solutions
          </p>
        </motion.div>

        {/* Technical Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="glass-card p-6 rounded-xl hover:border-primary/50 transition-all duration-300 group relative cyber-border overflow-hidden"
              whileHover={{
                boxShadow: "0 0 30px hsl(185 100% 60% / 0.3)",
              }}
            >
              {/* Animated corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="flex items-center gap-3 mb-6 relative z-10">
                <motion.div
                  className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors relative"
                  whileHover={{
                    boxShadow: "0 0 20px hsl(185 100% 60% / 0.5)",
                  }}
                >
                  <category.icon className="text-primary" size={24} />
                </motion.div>
                <h3 className="font-semibold text-lg">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2 relative z-10">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    className="skill-badge relative"
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 0 15px hsl(185 100% 60% / 0.4)",
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <h3 className="text-xl font-semibold mb-6">Soft Skills</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {softSkills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 to-teal/10 border border-primary/20 font-medium hover:border-primary/50 transition-all duration-300 cursor-default relative group"
                whileHover={{
                  boxShadow: "0 0 20px hsl(185 100% 60% / 0.4)",
                  scale: 1.05,
                }}
              >
                <span className="relative z-10">{skill}</span>
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-teal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
