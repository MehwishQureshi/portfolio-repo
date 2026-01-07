import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Trophy, Award, Users, Medal } from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    title: 'Baker Hughes Hackathon 2025',
    description: 'Runner-up with GreenPulse energy monitoring platform',
    type: 'Competition',
  },
  {
    icon: Award,
    title: 'Codemania Coding Contest',
    description: 'Winner at Sphinx 2024 technical fest',
    type: 'Competition',
  },
  {
    icon: Users,
    title: 'Code to Career Club Lead',
    description: 'Leading Placement & Training Cell initiatives',
    type: 'Leadership',
  },
  {
    icon: Users,
    title: 'CS Club Joint Secretary',
    description: 'Technical & Media roles for Computer Science Club',
    type: 'Leadership',
  },
  {
    icon: Medal,
    title: 'MST Volleyball Champion',
    description: 'Gold medalist (2024), Silver medalist (2025)',
    type: 'Sports',
  },
  {
    icon: Award,
    title: 'Contest Designer',
    description: 'Designing coding contests for C2C Club (Sep 2024 – Aug 2025)',
    type: 'Leadership',
  },
];

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 relative bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">Recognition</span>
          <h2 className="section-heading">
            Achievements & <span className="gradient-text">Leadership</span>
          </h2>
          <p className="section-subheading mx-auto">
            Driving impact through competitions, leadership, and community
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="glass-card p-6 rounded-xl hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0">
                  <achievement.icon className="text-primary" size={24} />
                </div>
                <div>
                  <span className="text-xs text-primary font-medium mb-1 block">
                    {achievement.type}
                  </span>
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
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

export default Achievements;
