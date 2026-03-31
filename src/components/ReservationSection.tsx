import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Check } from "lucide-react";

const ReservationSection = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="reservation" className="py-24 bg-background relative texture-overlay">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <p className="font-accent text-sm uppercase tracking-[0.2em] text-secondary mb-3">
            {t("Réserver", "Book")}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            {t("Votre table vous attend", "Your table awaits")}
          </h2>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto bg-card rounded-2xl p-8 border border-border"
        >
          {submitted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 rounded-full bg-primary mx-auto flex items-center justify-center mb-4">
                <Check size={32} className="text-primary-foreground" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-2">
                {t("Réservation confirmée !", "Booking confirmed!")}
              </h3>
              <p className="text-muted-foreground">
                {t("Nous vous attendons avec impatience.", "We can't wait to welcome you.")}
              </p>
            </motion.div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { name: "name", label: t("Nom complet", "Full name"), type: "text", full: false },
                { name: "phone", label: t("Téléphone", "Phone"), type: "tel", full: false },
                { name: "date", label: "Date", type: "date", full: false },
                { name: "time", label: t("Heure", "Time"), type: "time", full: false },
                { name: "guests", label: t("Nombre de convives", "Number of guests"), type: "number", full: false },
              ].map((field) => (
                <div key={field.name} className={field.full ? "md:col-span-2" : ""}>
                  <label className="font-accent text-sm text-muted-foreground mb-2 block">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    required
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              ))}
              <div className="md:col-span-2">
                <label className="font-accent text-sm text-muted-foreground mb-2 block">
                  {t("Demandes spéciales", "Special requests")}
                </label>
                <textarea
                  rows={3}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full font-accent text-lg px-8 py-4 rounded-full bg-primary text-primary-foreground hover:bg-terracotta-light transition-all glow-terracotta"
                >
                  {t("Confirmer la réservation", "Confirm booking")}
                </button>
              </div>
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
};

export default ReservationSection;
