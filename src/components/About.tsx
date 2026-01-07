import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Code, Trophy, Users } from 'lucide-react';

const stats = [
  { icon: Code, value: '700+', label: 'DSA Problems Solved' },
  { icon: Trophy, value: '5+', label: 'Hackathon Wins' },
  { icon: Users, value: '2+', label: 'Years Experience' },
  { icon: GraduationCap, value: '2026', label: 'Graduation Year' },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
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

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                I'm <span className="text-foreground font-semibold">Mehwish Qureshi</span>, 
                a final-year B.Tech student in Computer Science & Engineering at{' '}
                <span className="text-primary">Malaviya National Institute of Technology (MNIT), Jaipur</span>.
              </p>
              <p>
                With a strong foundation in <span className="text-foreground">Data Structures & Algorithms</span>, 
                I've solved over 700+ problems across platforms like LeetCode and GeeksforGeeks. 
                My technical expertise spans across <span className="text-foreground">MERN Stack Development</span>, 
                <span className="text-foreground"> AI/ML</span>, and core CS fundamentals including DBMS, 
                OOPs, Operating Systems, and Computer Networks.
              </p>
              <p>
                Beyond coding, I'm an active leader—serving as <span className="text-primary">Club Lead</span> for 
                the Code to Career Club and <span className="text-primary">Joint Secretary</span> of the 
                Computer Science Club. I believe in the power of technology to create meaningful impact 
                and am always eager to take on new challenges.
              </p>
            </div>

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 p-6 glass-card rounded-xl"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <GraduationCap className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">B.Tech in Computer Science & Engineering</h3>
                  <p className="text-muted-foreground">
                    Malaviya National Institute of Technology, Jaipur
                  </p>
                  <p className="text-primary text-sm mt-1">Expected Graduation: 2026</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Stats Grid */}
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
                className="glass-card p-6 rounded-xl text-center group hover:border-primary/50 transition-all duration-300"
              >
                <stat.icon className="mx-auto mb-4 text-primary group-hover:scale-110 transition-transform" size={32} />
                <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
