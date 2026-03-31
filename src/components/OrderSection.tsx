import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Clock, MessageCircle, Truck } from "lucide-react";

const OrderSection = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-card relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/5 pointer-events-none" />
      <div className="container mx-auto px-4 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-accent text-sm uppercase tracking-[0.2em] text-secondary mb-3">
            {t("Commander", "Order Online")}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            {t("Trop loin pour venir ?", "Can't make it?")}
          </h2>
          <p className="font-heading text-xl md:text-2xl text-primary mb-8">
            {t("On vient à vous.", "We'll come to you.")}
          </p>

          <div className="flex justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 bg-background rounded-full px-5 py-2 border border-border">
              <Clock size={18} className="text-secondary" />
              <span className="font-accent text-sm">30-45 min</span>
            </div>
            <div className="flex items-center gap-2 bg-background rounded-full px-5 py-2 border border-border">
              <Truck size={18} className="text-secondary" />
              <span className="font-accent text-sm">{t("Cotonou & environs", "Cotonou & surroundings")}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/22900000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 font-accent px-8 py-4 rounded-full bg-[#25D366] text-secondary-foreground text-lg hover:brightness-110 transition-all"
            >
              <MessageCircle size={20} />
              {t("Commander sur WhatsApp", "Order on WhatsApp")}
            </a>
            <button className="font-accent px-8 py-4 rounded-full border-2 border-primary text-primary text-lg hover:bg-primary hover:text-primary-foreground transition-all">
              {t("Livraison à domicile", "Home Delivery")}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OrderSection;
