import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
const projects = [
  {
    title: "GreenPulse - Energy Management Platform",
    description:
      "Green Pulse is a comprehensive energy management platform designed to help institutions monitor, analyze, and optimize their carbon footprint and energy consumption. The platform integrates blockchain technology for energy trading, a React-based gamified dashboard for data visualization, and an AI-powered chatbot for user assistance.",
    tech: [
      "React",
      "Node/Express",
      "JWT Authentication",
      "MongoDB",
      "Python Flask",
      "Blockchain",
    ],
    github: "https://github.com/MehwishQureshi/green-pulse-private",
    live: "#",
    featured: true,
    image: "/projects/greenpulse.png",
  },

  {
    title: "GLCM-Based Brain Tumor Classification",
    description:
      "Developed a machine learning model to classify brain tumors into four categories—glioma, meningioma, pituitary, and no-tumor. Extracted texture features from medical images using GLCM, applied Logistic Regression for multi-class classification, and visualized classification results and feature distributions using Matplotlib.",
    tech: ["Python3", "OpenCV", "NumPy", "Matplotlib"],
    github: "https://github.com/MehwishQureshi/texture-based-tumor-detection",
    featured: true,
    image: "/projects/brain-tumor.png",
  },

  {
    title: "WhatsApp Chat Analyzer",
    description:
      "Developed an interactive data analysis tool to extract insights from exported WhatsApp chat files. The application parses personal and group chats to analyze message activity, user participation, emoji usage, media sharing patterns, and time-based trends. Built a Streamlit-based dashboard for visualizing chat statistics and engagement metrics.",
    tech: ["Python", "Streamlit", "pandas", "regex", "emoji"],
    github: "https://github.com/MehwishQureshi/whatsapp-chat-analyzer",
    featured: false,
    live: "https://whatsapp-chat-analyzer-0siz.onrender.com/",
    image: "/projects/whatsapp-chat-analyzer.png",
  },

  {
    title: "AirRelax - Airport Lounge Management System",
    description:
      "AirRelax is a design-focused, and highly functional Python-based Airport Lounge Management System. It utilizes Python 3, Tkinter, and MySQL to provide an easy-to-use and visually appealing interface for managing airport lounges.This system allows the management of lounge reservations, guest details, and more, all while ensuring smooth operation with secure, database-backed storage.",
    tech: ["Python3", "Tkinter", "MySQL"],
    github: "https://github.com/MehwishQureshi/Air-Relax",
    featured: true,
    image: "/projects/air-relax.png",
  },
  {
    title: "Cognify - Memory Challenge Game",
    description:
      "Interactive browser-based color sequence memory game featuring responsive UI with audio-visual feedback for an engaging gaming experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/MehwishQureshi/cognify-memory-challenge-game",
    live: "https://cognify-memory-challenge-game.vercel.app/",
    featured: false,
    image: "/projects/memory-game.png",
  },

  {
    title: "TinDog – Find Your Dog's Perfect Match!",
    description:
      "TinDog is a beautifully designed, responsive website for a fictional dog dating app — think Tinder, but for dogs! Built with HTML, CSS, and Bootstrap, this project showcases front-end web development skills and creative UI/UX design.",
    tech: ["HTML5", "CSS3", "Bootstrap 5"],
    github: "https://github.com/MehwishQureshi/tin-dog-website",
    live: "https://tin-dog-website-zeta.vercel.app/",
    featured: false,
    image: "/projects/tin-dog.png",
  },

  {
    title: "  Virtual Drum Kit",
    description:
      "A fun and interactive virtual drum kit built using HTML, CSS, and JavaScript. This project plays different drum sounds when specific keys are pressed or clicked — just like playing a real drum set using your keyboard!",
    tech: ["HTML", "CSS", "JavaScript", "Audio Files"],
    github: "https://github.com/MehwishQureshi/drum-kit",
    live: "https://drum-kit-three-gamma.vercel.app/",
    featured: false,
    image: "/projects/drum-kit.png",
  },

  {
    title: "  Stone Paper Scissors Game",
    description:
      "A classic Stone-Paper-Scissors (aka Rock-Paper-Scissors) hand game simulation built using HTML, CSS, and JavaScript. Play against the computer and test your luck and reflexes in a fun, interactive UI.",
    tech: ["HTML", "CSS3", "JavaScript"],
    github:
      "https://github.com/MehwishQureshi/hand-game-simulation-stone-paper-scissors",
    live: "https://hand-game-simulation-stone-paper-sc.vercel.app/",
    featured: false,
    image: "/projects/stone-paper-scissors.png",
  },

  {
    title: "  Tic Tac Toe Game",
    description:
      "A simple and interactive Tic Tac Toe (also known as Noughts and Crosses) web-based game built using HTML, CSS, and Vanilla JavaScript. Challenge a friend or play solo against a logical interface — all in your browser!",
    tech: ["HTML5", "CSS3", "JavaScript[ES6]"],
    github: "https://github.com/MehwishQureshi/tic-tac-toe",
    live: "https://tic-tac-toe-liard-sigma-27.vercel.app/",
    featured: false,
    image: "/projects/tic-tac-toe.png",
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const otherProjects = projects.filter(
    (p) => !p.featured || !featuredProjects.includes(p)
  );

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      {/* Background Accent */}
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-primary/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">
            Recent Work
          </span>
          <h2 className="section-heading">
            Personal <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subheading mx-auto">
            Innovative solutions built with modern technologies
          </p>
        </motion.div>

        {/* Featured Projects Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">
            <span className="gradient-text">Featured</span> Projects
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="group relative overflow-hidden"
              >
                {/* Hexagonal/Unique Shape Container */}
                <div className="relative p-1 bg-gradient-to-br from-primary/20 via-teal/20 to-cyan/20 rounded-2xl">
                  <div className="relative bg-card rounded-2xl overflow-hidden h-full">
                    {/* Corner Accents */}
                    <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* IMAGE / MOCKUP AREA */}
                    <div className="relative h-52 overflow-hidden">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary/10 via-teal/10 to-cyan/10" />
                      )}

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-center gap-4 pb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 rounded-full bg-primary/90 hover:bg-primary transition transform hover:scale-110"
                        >
                          <Github size={20} />
                        </a>
                        {project.live && project.live !== "#" && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-full bg-primary/90 hover:bg-primary transition transform hover:scale-110"
                          >
                            <ExternalLink size={20} />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {project.description}
                      </p>

                      {/* TECH STACK */}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Other Projects Section */}
        {otherProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-8 text-center">
              Other <span className="gradient-text">Projects</span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.05 }}
                  className="group relative overflow-hidden"
                >
                  {/* Slanted/Asymmetric Design */}
                  <div className="relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                    {/* Diagonal accent line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-teal to-transparent" />

                    {/* IMAGE */}
                    <div className="relative h-40 overflow-hidden">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary/10 to-teal/10" />
                      )}

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full bg-primary/80 hover:bg-primary transition"
                        >
                          <Github size={18} />
                        </a>
                        {project.live && project.live !== "#" && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-primary/80 hover:bg-primary transition"
                          >
                            <ExternalLink size={18} />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="p-5">
                      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                        {project.title.trim()}
                      </h3>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                        {project.description}
                      </p>

                      {/* TECH STACK */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-xs rounded bg-primary/10 text-primary border border-primary/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;
