import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollingCarouselProps {
  images: { src: string; alt: string }[];
  speed?: number; // Higher is slower
  className?: string;
}

const ScrollingCarousel: React.FC<ScrollingCarouselProps> = ({
  images,
  speed = 40,
  className,
}) => {
  // Double the images to create the infinite loop effect
  const duplicatedImages = [...images, ...images];

  return (
    <div className={cn("relative w-full overflow-hidden py-10", className)}>
      <div className="flex w-max">
        <motion.div
          className="flex gap-4 md:gap-8 px-4"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: speed,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {duplicatedImages.map((image, index) => (
            <motion.div
              key={index}
              className="relative aspect-[4/5] w-[280px] md:w-[400px] overflow-hidden rounded-2xl border border-secondary/20 shadow-xl"
              whileHover={{ 
                scale: 1.02, 
                rotateZ: (index % 2 === 0 ? 1 : -1),
                transition: { duration: 0.3 }
              }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-accent text-lg">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Gradient Overlays for smooth entry/exit */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
    </div>
  );
};

export default ScrollingCarousel;
