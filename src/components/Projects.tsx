"use client";

import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Multimodal Violence Detection",
    category: "AI & Computer Vision",
    description: "Multimodal AI combining video, audio cues, and facial expressions to detect violence using TensorFlow, OpenCV, 3D CNNs, and LSTMs.",
  },
  {
    id: 2,
    title: "LAWKEASH",
    category: "LLM & Retrieval-Augmented Gen",
    description: "AI-Powered Indian Legal Research Assistant combining semantic retrieval with LoRA fine-tuned LLMs.",
  },
  {
    id: 3,
    title: "PlayBox Multivendor E-commerce",
    category: "Full-Stack Web Dev",
    description: "Django and React marketplace with vendor management, product listings, and secure Razorpay integration.",
  },
  {
    id: 4,
    title: "DocuChat RAG Chatbot",
    category: "Generative AI",
    description: "Modular chatbot with Pinecone vector search, document ingestion, and LangChain-based contextual responses.",
  },
  {
    id: 5,
    title: "DefendHer SOS App",
    category: "Deep Learning",
    description: "YOLOv5 object detection model detecting violent activity in surveillance videos with real-time SOS alerts.",
  },
  {
    id: 6,
    title: "CarbonScope",
    category: "Web Engineering",
    description: "Institutional carbon footprint tracker calculating and visualizing emissions (Published in IJERA).",
  }
];

export default function Projects() {
  return (
    <section className="relative w-full bg-[#121212] pt-10 pb-32 px-6 md:px-20 text-white z-20">
      
      {/* Top transition gradient from Canvas to content */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-[#121212] pointer-events-none -mt-32" />

      {/* Connection / "Keep Scrolling" visual */}
      <div className="flex flex-col items-center justify-center mb-32 opacity-50">
        <motion.div
           animate={{ y: [0, 15, 0] }}
           transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
           className="h-24 w-px bg-gradient-to-b from-emerald-500/0 via-emerald-500 to-emerald-500/0"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-16">
          Selected <span className="text-emerald-500">Works</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative p-8 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.05] transition-colors duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <p className="text-sm font-mono text-emerald-400 mb-4">
                  {project.category}
                </p>
                <h3 className="text-2xl font-semibold mb-3">
                  {project.title}
                </h3>
                <p className="text-neutral-400">
                  {project.description}
                </p>
              </div>

              {/* Decorative Blur Glow */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 blur-[80px] group-hover:bg-emerald-500/10 transition-colors duration-500 rounded-full pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
