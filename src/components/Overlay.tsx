"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  scrollProgress: MotionValue<number>;
}

export default function Overlay({ scrollProgress }: OverlayProps) {
  // Section 1: "My Name. Creative Developer." (0% scroll, fades out early)
  const opacity1 = useTransform(scrollProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const y1 = useTransform(scrollProgress, [0, 0.2], [0, -50]);

  // Section 2: "I build digital experiences." (Peaks at 30% scroll)
  const opacity2 = useTransform(scrollProgress, [0.15, 0.3, 0.45], [0, 1, 0]);
  const y2 = useTransform(scrollProgress, [0.15, 0.45], [50, -50]);

  // Section 3: "Bridging design and engineering." (Peaks at 55% scroll)
  const opacity3 = useTransform(scrollProgress, [0.40, 0.55, 0.70], [0, 1, 0]);
  const y3 = useTransform(scrollProgress, [0.40, 0.70], [50, -50]);

  // Section 4: New Section (Peaks at 85% scroll)
  const opacity4 = useTransform(scrollProgress, [0.70, 0.85, 0.95], [0, 1, 0]);
  const y4 = useTransform(scrollProgress, [0.70, 0.95], [50, -50]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-center px-6 md:px-20 text-white">
      {/* Section 1 - Center */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute w-full left-0 flex flex-col items-center justify-center text-center h-screen"
      >
        <div className="mt-[-10vh]">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 drop-shadow-lg">
            Bava Kurian Varghese
          </h1>
          <p className="text-xl md:text-2xl font-light text-neutral-300 drop-shadow-md">
            Full Stack Developer & AI Developer.
          </p>
        </div>
      </motion.div>

      {/* Scroll Down Indicator - Linked to opacity1 so it fades out */}
      <motion.div
        style={{ opacity: opacity1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-neutral-400 font-medium">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-5 h-8 border-2 border-neutral-400 rounded-full flex justify-center pt-1"
        >
          <motion.div className="w-1 h-2 bg-neutral-300 rounded-full" />
        </motion.div>
      </motion.div>

      {/* Section 2 - Left */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute w-full left-0 px-6 md:px-20 flex flex-col items-start justify-center"
      >
        <h2 className="text-4xl md:text-6xl font-bold max-w-2xl leading-tight">
          I build scalable <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            AI solutions.
          </span>
        </h2>
      </motion.div>

      {/* Section 3 - Right */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute w-full left-0 px-6 md:px-20 flex flex-col items-end justify-center text-right"
      >
        <h2 className="text-4xl md:text-6xl font-bold max-w-2xl leading-tight">
          Bridging the gap between <br />
          <span className="italic font-normal text-neutral-400">
            intelligent algorithms
          </span>{" "}
          &{" "}
          <span className="font-mono text-emerald-400 text-3xl md:text-5xl">
            {"<web_development />"}
          </span>
        </h2>
      </motion.div>

      {/* Section 4 - Center (New) */}
      <motion.div
        style={{ opacity: opacity4, y: y4 }}
        className="absolute w-full left-0 px-6 md:px-20 flex flex-col items-center justify-center text-center"
      >
        <h2 className="text-3xl md:text-5xl font-bold max-w-3xl leading-tight">
          Delivering reliable software systems <br className="hidden md:block" />
          <span className="text-neutral-400 font-light mt-4 block text-2xl md:text-3xl">
            to solve real-world business challenges.
          </span>
        </h2>
      </motion.div>
    </div>
  );
}
