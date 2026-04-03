"use client";

import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Languages",
    items: ["Python", "Java", "C", "JavaScript", "PHP"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["Django", "React", "FastAPI", "Flask", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "AI / Machine Learning",
    items: [
      "Generative AI", "LLMs", "RAG", "Hugging Face", "LoRA/PEFT", 
      "Model Inference", "Weights & Biases", "Prompt Engineering", 
      "YOLO", "3D CNNs", "Embeddings"
    ],
  },
  {
    category: "Databases & Tools",
    items: [
      "MySQL", "PostgreSQL", "SQLite", "Pinecone", "ChromaDB",
      "Git", "Docker", "GCP", "Vercel", "Heroku"
    ],
  }
];

export default function Skills() {
  return (
    <section className="relative w-full bg-[#121212] py-24 px-6 md:px-20 text-white z-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-16">
          Technical <span className="text-emerald-500">Arsenal</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillsData.map((skillGroup, i) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/[0.02] border border-white/[0.05] p-6 rounded-2xl hover:bg-white/[0.04] transition-colors"
            >
              <h3 className="text-xl font-semibold mb-6 text-neutral-300">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 text-sm font-medium bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
