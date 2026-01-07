import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Database, Wrench, Brain } from 'lucide-react';

const skillCategories = [
  {
    title: 'Core CS',
    icon: Brain,
    skills: ['Data Structures', 'Algorithms', 'OOPS', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
  {
    title: 'Languages',
    icon: Code2,
    skills: ['C/C++', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Development',
    icon: Database,
    skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'FastAPI', 'Streamlit', 'HTML/CSS', 'Bootstrap', 'Tailwind'],
  },
  {
    title: 'Tools & Libraries',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'PostgreSQL', 'NumPy', 'Pandas', 'OpenCV', 'Scikit-learn'],
  },
];

const softSkills = ['Communication', 'Leadership', 'Time Management', 'Public Speaking', 'Problem Solving', 'Team Collaboration'];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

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
              className="glass-card p-6 rounded-xl hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <category.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold text-lg">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-badge">
                    {skill}
                  </span>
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
                className="px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 to-teal/10 border border-primary/20 font-medium hover:border-primary/50 transition-all duration-300 cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
