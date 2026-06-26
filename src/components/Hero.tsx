import { motion } from "framer-motion";
import { ArrowDown, FileText, Mail, Github, Linkedin } from "lucide-react";
import { Button } from "./ui/button";
import profileImage from "@/assets/profile-mehwish.jpg";
import heroIllustration from "@/assets/hero-illustration.png";
import TypingAnimation from "./TypingAnimation";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden pt-20"
    >
      {/* Cyber grid overlay */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(hsl(185 100% 60% / 0.3) 1px, transparent 1px),
              linear-gradient(90deg, hsl(185 100% 60% / 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg mb-4"
            >
              Hi there,
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 font-display tracking-wider"
            >
              <span className="text-foreground">I'm </span>
              <span className="gradient-text">Mehwish</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl font-medium mb-6 tracking-wide min-h-[2rem]"
            >
              <TypingAnimation
                texts={[
                  "Upcoming TPA @ Wells Fargo",
                  "Ex-Tech Intern @ Wells Fargo",
                  "MERN Stack Developer",
                  "AI/ML Enthusiast",
                ]}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground text-lg mb-8 max-w-xl leading-relaxed"
            >
              Computer Science grad from{" "}
              <span className="text-foreground font-medium">MNIT Jaipur</span>{" "}
              with a strong foundation in{" "}
              <span className="text-primary">Software Development</span> and{" "}
              <span className="text-primary">AI/ML</span>. Passionate about
              building technology that solves real-world problems.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <Button variant="hero" size="lg" className="group" asChild>
                <a
                  href="https://drive.google.com/file/d/1bAgOz3t3t4rVASzoEz8Y3lnNAqUereca/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="mr-2 h-5 w-5" />
                  View Resume
                </a>
              </Button>

              <Button variant="outline" size="lg" asChild>
                <a href="#contact">
                  <Mail className="mr-2 h-5 w-5" />
                  Contact Me
                </a>
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-4"
            >
              <a
                href="https://github.com/MehwishQureshi"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all duration-300"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/mehwish-qureshi-2a5a37293/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all duration-300"
              >
                <Linkedin size={20} />
              </a>
              <div className="h-px w-16 bg-border" />
              <a
                href="mailto:mehwish.qureshi2020@gmail.com"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                mehwish.qureshi2020@gmail.com
              </a>
            </motion.div>
          </motion.div>

          {/* Right Content - Image & Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative">
              {/* Profile Image */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="relative z-10 mx-auto w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96"
              >
                {/* Animated rings */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-primary/20"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-cyan/20"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    delay: 1,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-cyan to-teal rounded-full blur-2xl opacity-40 animate-pulse-glow" />
                <motion.div
                  className="relative w-full h-full rounded-full overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={profileImage}
                    alt="Mehwish Qureshi"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 border-4 border-primary/50 rounded-full" />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-cyan/20 rounded-full" />
                </motion.div>
              </motion.div>

              {/* Floating Illustration */}
              <motion.img
                src={heroIllustration}
                alt="Tech illustration"
                className="absolute -bottom-10 -right-10 w-48 md:w-64 opacity-50 animate-float hidden lg:block"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 0.8 }}
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-sm">Scroll Down</span>
            <ArrowDown size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
