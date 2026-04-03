"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import Overlay from "./Overlay";

// Configuration for the image sequence
const FRAME_COUNT = 75; // 75 frames available
const SEQUENCE_DIR = "/sequence/";

// Type-safe frame generation function
const getFramePath = (index: number) => {
  const paddedIndex = index.toString().padStart(2, "0");
  return `${SEQUENCE_DIR}frame_${paddedIndex}_delay-0.066s.png`;
};

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);

  // Framer Motion scroll hook targeting the 500vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Preload images on mount
  useEffect(() => {
    let loadedCount = 0;
    const tempImages: HTMLImageElement[] = new Array(FRAME_COUNT);

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new window.Image();
      // Use standard loading, but prioritize earlier frames if possible by just triggering them
      img.src = getFramePath(i);

      img.onload = () => {
        loadedCount++;
        tempImages[i] = img;

        // As soon as the first frame loads, we can mark it "ready enough" to display
        if (i === 0) {
          setImages([...tempImages]);
          setImagesLoaded(true);
        }

        // Once fully loaded, commit the entire array to state aggressively
        // to prevent reference drops
        if (loadedCount === FRAME_COUNT) {
          setImages([...tempImages]);
        }
      };
    }
  }, []);

  // Function to draw a specific frame to the canvas
  const drawFrame = useCallback((frameIndex: number) => {
    if (!imagesLoaded || images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[frameIndex];
    if (!img) return;

    // Set canvas dimensions to window size dynamically on each draw
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Object-fit: cover logic
    const imgAspect = img.width / img.height;
    const canvasAspect = canvas.width / canvas.height;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (imgAspect > canvasAspect) {
      drawHeight = canvas.height;
      drawWidth = img.width * (drawHeight / img.height);
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = 0;
    } else {
      drawWidth = canvas.width;
      drawHeight = img.height * (drawWidth / img.width);
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, [images, imagesLoaded]);

  // Initial Draw when loaded
  useEffect(() => {
    if (imagesLoaded) {
      drawFrame(0);
    }
  }, [imagesLoaded, drawFrame]);

  // Listen to scroll changes and update frame index
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!imagesLoaded) return;

    const frameIndex = Math.min(
      FRAME_COUNT - 1,
      Math.floor(latest * FRAME_COUNT)
    );

    if (frameIndex !== currentFrameIndex) {
      setCurrentFrameIndex(frameIndex);
      requestAnimationFrame(() => drawFrame(frameIndex));
    }
  });

  // Handle resize events
  useEffect(() => {
    const handleResize = () => {
      drawFrame(currentFrameIndex);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame, currentFrameIndex]);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[500vh] bg-[#121212]"
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center text-white/50 z-20">
            Loading visual experience...
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
        />

        {/* Layer 2: Overlay Text */}
        <Overlay scrollProgress={scrollYProgress} />
      </div>
    </section>
  );
}
