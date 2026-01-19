import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Award, Medal } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "Baker Hughes Virtual Hackathon 2025",
    description:
      "Runners-Up among 120+ teams nationwide. Led the development of GreenPulse, a real-time energy intelligence platform with live dashboards, anomaly detection, gamified leaderboards, and blockchain-enabled transparent energy transactions for sustainable energy usage.",
    type: "Hackathon",
    image: "../assets/team-phoenix.jpg",
  },
  {
    icon: Award,
    title: "Codemane Coding Contest, Sphinx 2023",
    description:
      "Secured 1st place at the Sphinx 2024 Technical Fest, winning the Codemane Coding Contest by demonstrating strong problem-solving skills, algorithmic thinking, and coding efficiency under time constraints.",
    type: "Coding Competition",
  },

  {
    icon: Award,
    title: "Problem Solving",
    description:
      "700+ LeetCode problems solved | LeetCoding Challenge Winner (Jan, Jul, Aug 2024) | 3★ GFG (Max 1702) | Rank 347 (Weekly 159).",
    type: "Programming",
  },

  {
    icon: Award,
    title: "Abacus & Mental Arithmetic Competitions",
    description:
      "Achieved THIRD place at the 11th National Level Abacus Competition and FIRST place at the 9th Rajasthan State Level Abacus & Mental Arithmetic Competition (Issued by Ideal Play Abacus Pvt Ltd, Jan 2017).",
    type: "Mental Arithmetic",
  },

  {
    icon: Award,
    title: "International Abacus Distinction",
    description:
      "DISTINCTION holder in the International Standard Abacus Mental Arithmetic Proficiency Examination.",
    type: "Mental Arithmetic",
  },

  {
    icon: Medal,
    title: "Malaviya Sports Tournament (MST) – Volleyball",
    description:
      "Gold Medalist (2024) and Silver Medalist (2025) in Volleyball at the Malaviya Sports Tournament (MST), demonstrating teamwork, consistency, and competitive sportsmanship.",
    type: "Sports",
  },

  {
    icon: Medal,
    title: "Desportivos (LNMIIT) – Volleyball",
    description: "Secured Silver Medal in Volleyball at Desportivos, LNMIIT.",
    type: "Sports",
  },
];

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 relative bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">
            Recognition
          </span>
          <h2 className="section-heading">Achievements</h2>
          <p className="section-subheading mx-auto">
            Recognition through competitions and sports excellence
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
