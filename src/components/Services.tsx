import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Globe, Brain, Bot, BarChart3 } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'MERN Stack Development',
    description: 'End-to-end web application development using MongoDB, Express.js, React.js, and Node.js with modern best practices.',
  },
  {
    icon: Brain,
    title: 'AI/ML Solutions',
    description: 'Machine learning models and AI-powered prototypes for image classification, NLP, and predictive analytics.',
  },
  {
    icon: Bot,
    title: 'AI Agents & Automation',
    description: 'Custom AI agents, chatbots, and automation systems using LLMs, RAG pipelines, and API integrations.',
  },
  {
    icon: BarChart3,
    title: 'Data Analysis & Insights',
    description: 'Comprehensive data analysis, visualization, and actionable insights using Python, SQL, and modern analytics tools.',
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">Services</span>
          <h2 className="section-heading">
            What I <span className="gradient-text">Offer</span>
          </h2>
          <p className="section-subheading mx-auto">
            Professional services to bring your ideas to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="glass-card p-6 rounded-xl text-center group hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="mx-auto w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-teal/20 flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-teal/30 transition-colors">
                <service.icon className="text-primary" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
