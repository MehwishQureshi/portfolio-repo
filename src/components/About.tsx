import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Code, Trophy, Users } from "lucide-react";

const stats = [
  {
    icon: Code,
    value: "700+",
    label: "DSA Problems solved",
  },
  {
    icon: Trophy,
    value: "Runners-Up",
    label: "Baker Hughes Virtual Hackathon 2025",
  },
  {
    icon: Users,
    value: "MERN + AI/ML",
    label: "Tech Stack",
  },
  {
    icon: GraduationCap,
    value: "2026",
    label: "Graduation Year",
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(185 100% 65%) 1px, transparent 0)`,
          backgroundSize: "40px 40px"
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">About Me</span>
          <h2 className="section-heading">
            Passionate About <span className="gradient-text">Technology</span>
          </h2>
          <p className="section-subheading mx-auto">
            A driven software engineer with a love for solving complex problems
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* About Content - Hexagonal/Unique Shape */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Decorative Border */}
            <div className="absolute -inset-1 bg-gradient-to-br from-primary/20 via-teal/20 to-cyan/20 rounded-2xl blur-sm opacity-50" />
            <div className="relative bg-card/80 backdrop-blur-sm border border-primary/20 rounded-2xl p-8">
              {/* Corner decorations */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary/50" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/50" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary/50" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary/50" />

              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  I'm{" "}
                  <span className="text-foreground font-semibold">
                    Mehwish Qureshi
                  </span>
                  , a final-year B.Tech student in Computer Science & Engineering
                  at{" "}
                  <span className="text-primary">
                    Malaviya National Institute of Technology (MNIT), Jaipur
                  </span>
                  .
                </p>

                <p>
                  With a strong foundation in{" "}
                  <span className="text-foreground">
                    Data Structures & Algorithms
                  </span>
                  , I've solved over <span className="text-foreground">700+</span>{" "}
                  problems across platforms like LeetCode and GeeksforGeeks. My
                  technical interests span{" "}
                  <span className="text-foreground">MERN Stack Development</span>,{" "}
                  <span className="text-foreground">AI/ML</span>, and core
                  computer science fundamentals including DBMS, OOPs, Operating
                  Systems, and Computer Networks.
                </p>

                <p>
                  Beyond coding, I've actively contributed to the student
                  technical community— serving as a{" "}
                  <span className="text-primary">Contest Designer</span> for the
                  Code to Career (C2C) Club and as{" "}
                  <span className="text-primary">
                    Joint Secretary (Technical & Media)
                  </span>{" "}
                  of the Computer Science Club. I've also been an active{" "}
                  <span className="text-foreground">volleyball player</span>.
                  Additionally, I was the{" "}
                  <span className="text-primary">
                    Runners-Up at the Baker Hughes Virtual Hackathon
                  </span>
                  , where our team built a sustainability-focused technology
                  solution.
                </p>
              </div>

              {/* Education Card - Slanted Design */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-8 p-6 bg-gradient-to-br from-primary/10 via-transparent to-teal/10 border border-primary/30 rounded-xl relative overflow-hidden group"
              >
                {/* Diagonal accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full opacity-50" />
                <div className="relative flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors">
                    <GraduationCap className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">
                      B.Tech in Computer Science & Engineering
                    </h3>
                    <p className="text-muted-foreground">
                      Malaviya National Institute of Technology, Jaipur
                    </p>
                    <p className="text-primary text-sm mt-1">
                      Expected Graduation: 2026
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Stats Grid - Hexagonal Style */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className="relative group"
              >
                {/* Hexagonal border effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 via-teal/30 to-cyan/30 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative bg-card/80 backdrop-blur-sm border border-border/50 rounded-xl p-6 text-center group-hover:border-primary/50 transition-all duration-300">
                  {/* Corner accent */}
                  <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <stat.icon
                    className="mx-auto mb-4 text-primary group-hover:scale-110 transition-transform"
                    size={32}
                  />
                  <div className="text-3xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
