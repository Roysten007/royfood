import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";

import galleryInterior from "@/assets/gallery-interior.jpg";
import galleryDiners from "@/assets/gallery-diners.jpg";
import galleryFeast from "@/assets/gallery-feast.jpg";
import aboutChef from "@/assets/about-chef.jpg";
import dishThieboudienne from "@/assets/dish-thieboudienne.jpg";
import dishEntrecote from "@/assets/dish-entrecote.jpg";
import dishRoyalBowl from "@/assets/dish-royal-bowl.jpg";
import dishMoules from "@/assets/dish-moules.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const GallerySection = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const images = [
    { src: galleryInterior, caption: t("Notre salle", "Our dining room"), span: "md:col-span-2 md:row-span-2" },
    { src: dishThieboudienne, caption: "Thiéboudienne Royale", span: "" },
    { src: galleryDiners, caption: t("Moments de partage", "Moments of sharing"), span: "" },
    { src: dishEntrecote, caption: "Entrecôte Bordelaise", span: "" },
    { src: aboutChef, caption: t("En cuisine", "In the kitchen"), span: "md:row-span-2" },
    { src: galleryFeast, caption: t("Le festin", "The feast"), span: "md:col-span-2" },
    { src: dishRoyalBowl, caption: "Le Royal Bowl", span: "" },
    { src: dishMoules, caption: "Moules Marinières", span: "" },
    { src: heroBg, caption: t("L'art de la table", "The art of dining"), span: "" },
  ];

  return (
    <section id="gallery" className="py-24 bg-card texture-overlay">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <p className="font-accent text-sm uppercase tracking-[0.2em] text-secondary mb-3">
            {t("L'Ambiance", "The Vibe")}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            {t("Galerie", "Gallery")}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.08 }}
              className={`group relative rounded-xl overflow-hidden cursor-pointer ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.caption}
                loading="lazy"
                className="w-full h-full min-h-[200px] object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="font-accent text-sm text-foreground">{img.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
