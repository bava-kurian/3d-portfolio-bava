"use client";

import { motion } from "framer-motion";

const experienceData = [
  {
    role: "AI Intern",
    company: "Digiship Marine Solutions Pvt. Ltd.",
    date: "September 2025 - Present",
    bullets: [
      "Developing AI-integrated full-stack applications for maritime and logistics use cases.",
      "Designing and implementing ML models for data-driven decision-making in marine operations.",
      "Working with computer vision and predictive analytics to improve operational safety.",
      "Integrating AI models with backend APIs and dashboards for real-time insights.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Incial-Branding Company",
    date: "April 2025 - September 2025",
    bullets: [
      "Built and maintained responsive portfolio and branding websites using React.",
      "Optimized frontend performance, accessibility, and SEO.",
      "Integrated REST APIs and dynamic content into client-facing applications.",
      "Collaborated with UI/UX designers in an Agile development environment.",
    ],
  },
  {
    role: "Freelance Web Developer",
    company: "Remote",
    date: "2023 - Present",
    bullets: [
      "Designed and developed responsive frontend websites using React and modern CSS.",
      "Translated client requirements into functional, user-friendly web interfaces.",
      "Optimized website performance, accessibility, and cross-device compatibility.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="relative w-full bg-[#121212] py-24 px-6 md:px-20 text-white z-20 border-t border-white/[0.05]">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-16">
          Work <span className="text-emerald-500">Experience</span>
        </h2>

        <div className="space-y-12">
          {experienceData.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline Line (Mobile mostly, or stylized on desktop) */}
              <div className="absolute left-0 top-2 bottom-0 w-px bg-white/[0.1] md:hidden" />
              <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-emerald-500 md:hidden" />

              <div className="md:grid md:grid-cols-4 md:gap-8 items-start">
                <div className="md:col-span-1 mb-4 md:mb-0 text-sm font-mono text-neutral-400 mt-1">
                  {job.date}
                </div>
                <div className="md:col-span-3">
                  <h3 className="text-2xl font-semibold text-white mb-1">
                    {job.role}
                  </h3>
                  <p className="text-emerald-400 font-medium mb-4">
                    {job.company}
                  </p>
                  <ul className="space-y-2 text-neutral-400 list-disc list-inside">
                    {job.bullets.map((bullet, j) => (
                      <li key={j} className="text-sm leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
