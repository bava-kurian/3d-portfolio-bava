"use client";

import { motion } from "framer-motion";

const education = [
  {
    degree: "BTech in Computer Science and Engineering",
    school: "Amal Jyothi College of Engineering, Kanjirappally",
    period: "2022 – Present",
    score: "CGPA 8.27",
  },
  {
    degree: "CBSE Higher Secondary Education",
    school: "BMM Senior Secondary School",
    period: "2020 – 2022",
    score: "90.4%",
  },
];

const achievements = [
  "Grand Finalist - Smart India Hackathon 2024",
  "National Level Hackathon Winner - AI Samasya",
  "Research Paper Published - IJERA on Carbon Footprint Tool",
  "State Finalist - Tech Pulse 2025- UL Cyberpark Hackathon",
  "Proficiency Prize - Sophia International Academy",
];

export default function Education() {
  return (
    <section className="relative w-full bg-[#121212] py-24 px-6 md:px-20 text-white z-20 border-t border-white/[0.05]">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16"
      >
        {/* Education Column */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Education
          </h2>
          <div className="space-y-8">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/[0.02] border border-white/[0.05] p-6 rounded-2xl"
              >
                <h3 className="text-xl font-semibold mb-1">
                  {edu.degree}
                </h3>
                <p className="text-emerald-400 font-medium text-sm mb-3">
                  {edu.school}
                </p>
                <div className="flex justify-between items-center text-neutral-400 text-sm">
                  <span>{edu.period}</span>
                  <span className="bg-white/10 px-2 py-1 rounded text-neutral-200">
                    {edu.score}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements Column */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Achievements
          </h2>
          <div className="space-y-4">
            {achievements.map((achievement, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/[0.03] transition-colors"
              >
                <span className="text-emerald-500 mt-1">🏆</span>
                <p className="text-neutral-300 font-medium">
                  {achievement}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
