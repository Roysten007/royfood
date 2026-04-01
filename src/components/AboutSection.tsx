import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import RollingCounter from "./ui/RollingCounter";
import { useLang } from "@/contexts/LanguageContext";
import aboutChef from "@/assets/about-chef.jpg";

const Counter = ({ end, label }: { end: string; label: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  // Extract numeric part from string (e.g., "+2,000" -> 2000, "4.9/5" -> 4.9, "2 -> 1" -> 1)
  const getNumericValue = (str: string) => {
    if (str.includes("→")) {
      const parts = str.split("→");
      return parseFloat(parts[parts.length - 1].trim().replace(/,/g, ""));
    }
    const match = str.match(/[\d.]+/);
    return match ? parseFloat(match[0].replace(/,/g, "")) : 0;
  };

  const targetValue = getNumericValue(end);

  useEffect(() => {
    if (inView) {
      setValue(targetValue);
    }
  }, [inView, targetValue]);

  // Determine prefix and suffix
  let prefix = "";
  let suffix = "";
  
  if (end.startsWith("+")) prefix = "+";
  if (end.includes("/")) suffix = end.substring(end.indexOf("/"));
  if (end.includes("→")) {
    const parts = end.split("→");
    prefix = parts[0].trim() + " → ";
  }

  // Determine specific places for the counter
  const getPlaces = (val: number, original: string) => {
    // If it has a comma like 2,000
    if (original.includes(",")) {
      const parts = val.toString().padStart(4, '0').split('');
      // Simplified: if it's 2000, we want [1000, ',', 100, 10, 1]
      // For now, let's just use manual places as a simple fix for "+2,000"
      if (val >= 1000) return [1000, ",", 100, 10, 1];
    }
    return undefined; // Let RollingCounter decide
  };

  const places = getPlaces(targetValue, end);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      className="text-center"
    >
      <div className="font-heading text-3xl md:text-5xl font-bold text-primary flex items-center justify-center">
        {prefix && <span>{prefix}</span>}
        <RollingCounter 
          value={value} 
          fontSize={40} 
          fontWeight="bold"
          textColor="hsl(var(--primary))"
          places={places}
        />
        {suffix && <span>{suffix}</span>}
      </div>
      <div className="font-accent text-sm text-muted-foreground mt-1 tracking-wider uppercase">{label}</div>
    </motion.div>
  );
};

const AboutSection = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative texture-overlay">
      <div className="container mx-auto px-4">
        <div ref={ref} className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden glow-terracotta">
              <img
                src={aboutChef}
                alt={t("Notre chef en cuisine", "Our chef at work")}
                loading="lazy"
                width={800}
                height={1024}
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-secondary flex items-center justify-center">
              <span className="font-heading text-secondary-foreground text-sm font-bold text-center leading-tight">
                {t("Fait\nmaison", "Home\nmade")}
              </span>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-accent text-sm uppercase tracking-[0.2em] text-secondary mb-3">
              {t("Notre Histoire", "Our Story")}
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
              {t("Une passion, deux saveurs", "One passion, two flavors")}
            </h2>
            <p className="font-body text-foreground/80 leading-relaxed text-lg mb-8">
              {t(
                "RoyFood est né d'une conviction simple : la bonne cuisine n'a pas de frontières. Entre le thiéboudienne de nos mères et le gratin de nos voyages, nous avons créé une table où tout le monde se retrouve. À Cotonou, au cœur du Bénin, nous cuisinons avec amour, authenticité et une touche d'audace.",
                "RoyFood was born from one simple belief: great food knows no borders. From the thiéboudienne of our mothers to the gratins of our travels, we built a table where everyone belongs. In the heart of Cotonou, Benin — we cook with love, authenticity, and a touch of boldness."
              )}
            </p>

            {/* Counters */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
              <Counter end="+2,000" label={t("Repas servis", "Meals served")} />
              <Counter end="2 → 1" label={t("Continents, 1 table", "Continents, 1 table")} />
              <Counter end="4.9/5" label={t("Satisfaction", "Satisfaction")} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
