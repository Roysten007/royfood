import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import ScrollingCarousel from "./ui/ScrollingCarousel";

import galleryInterior from "@/assets/gallery-interior.jpg";
import galleryDiners from "@/assets/gallery-diners.jpg";
import galleryFeast from "@/assets/gallery-feast.jpg";
import aboutChef from "@/assets/about-chef.jpg";
import dishThieboudienne from "@/assets/dish-thieboudienne.jpg";
import dishEntrecote from "@/assets/dish-entrecote.jpg";
import dishRoyalBowl from "@/assets/dish-royal-bowl.jpg";
import dishMoules from "@/assets/dish-moules.jpg";

const GallerySection = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const galleryImages = [
    { src: galleryInterior, alt: t("Notre salle", "Our dining room") },
    { src: dishThieboudienne, alt: "Thiéboudienne Royale" },
    { src: galleryDiners, alt: t("Moments de partage", "Moments of sharing") },
    { src: dishEntrecote, alt: "Entrecôte Bordelaise" },
    { src: aboutChef, alt: t("En cuisine", "In the kitchen") },
    { src: galleryFeast, alt: t("Le festin", "The feast") },
    { src: dishRoyalBowl, alt: "Le Royal Bowl" },
    { src: dishMoules, alt: "Moules Marinières" },
    // Adding more high-quality food images
    { src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop", alt: "Specialty Steak" },
    { src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop", alt: "Fresh Salad" },
    { src: "https://images.unsplash.com/photo-1567070506554-fbbad973892d?q=80&w=800&auto=format&fit=crop", alt: "African Flavors" },
    { src: "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800&auto=format&fit=crop", alt: "Lamb Dish" },
    { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop", alt: "Gourmet Pizza" },
    { src: "https://images.unsplash.com/photo-1550950158-d0d960dff51b?q=80&w=800&auto=format&fit=crop", alt: "Signature Burger" },
    { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop", alt: "Chef Specialty" },
    { src: "https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?q=80&w=800&auto=format&fit=crop", alt: "Plating Art" },
  ];

  return (
    <section id="gallery" className="py-24 bg-background overflow-hidden flex flex-col items-center">
      <div className="container mx-auto px-4 mb-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center"
        >
          <p className="font-accent text-sm uppercase tracking-[0.2em] text-secondary mb-3">
            {t("L'Ambiance", "The Vibe")}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
            {t("Galerie Expérience", "Gallery Experience")}
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-8"></div>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto italic">
            {t(
              "Découvrez notre univers culinaire en images.",
              "Discover our culinary universe in pictures."
            )}
          </p>
        </motion.div>
      </div>

      <div className="w-full relative mt-8">
        <ScrollingCarousel images={galleryImages} speed={60} />
      </div>
    </section>
  );
};

export default GallerySection;
