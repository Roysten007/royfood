import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const { t } = useLang();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="RoyFood fusion cuisine"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      </div>

      {/* Floating spice elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {["🌶️", "🌿", "⭐", "🍃", "✨"].map((emoji, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl md:text-4xl opacity-20"
            style={{
              left: `${15 + i * 18}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-accent text-sm md:text-base uppercase tracking-[0.3em] text-secondary mb-6"
        >
          {t("Deux continents. Une table. Une émotion.", "Two continents. One table. One emotion.")}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 max-w-4xl mx-auto"
        >
          {t(
            "Là où l'Afrique rencontre l'Europe dans votre assiette.",
            "Where Africa meets Europe on your plate."
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="font-body text-lg md:text-xl text-foreground/70 mb-10 max-w-2xl mx-auto"
        >
          {t(
            "Saveurs africaines. Finesse européenne. Chaleur de chez nous.",
            "African flavors. European finesse. The warmth of home."
          )}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#reservation"
            className="font-accent px-8 py-4 rounded-full bg-primary text-primary-foreground text-lg hover:bg-terracotta-light transition-all hover:shadow-lg glow-terracotta"
          >
            {t("Réserver une table", "Book a Table")}
          </a>
          <a
            href="#menu"
            className="font-accent px-8 py-4 rounded-full border-2 border-secondary text-secondary text-lg hover:bg-secondary hover:text-secondary-foreground transition-all"
          >
            {t("Voir le menu", "See the Menu")}
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-foreground/30 flex justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-primary" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
