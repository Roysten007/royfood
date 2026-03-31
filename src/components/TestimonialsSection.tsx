import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Star } from "lucide-react";

const TestimonialsSection = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const reviews = [
    {
      text: t(
        "Le meilleur thiéboudienne de Cotonou, servi avec une élégance européenne. Je reviens chaque semaine.",
        "The best thiéboudienne in Cotonou, served with European elegance. I come back every week."
      ),
      name: "Aminata K.",
      location: "Cotonou",
    },
    {
      text: t(
        "A hidden gem. The fusion dishes are creative and the atmosphere is just warm and welcoming.",
        "A hidden gem. The fusion dishes are creative and the atmosphere is just warm and welcoming."
      ),
      name: "James O.",
      location: "Lagos",
    },
    {
      text: t(
        "RoyFood c'est l'âme de chez nous avec le raffinement d'ailleurs. Incontournable.",
        "RoyFood is the soul of home with the refinement of abroad. A must-visit."
      ),
      name: "Sophie M.",
      location: "Abidjan",
    },
    {
      text: t(
        "L'entrecôte bordelaise est divine, et l'ambiance chaleureuse nous transporte.",
        "The entrecôte bordelaise is divine, and the warm atmosphere transports you."
      ),
      name: "Pierre D.",
      location: "Paris",
    },
    {
      text: t(
        "On sent l'amour dans chaque plat. Le Yassa Pasta est une pure merveille.",
        "You can feel the love in every dish. The Yassa Pasta is a pure marvel."
      ),
      name: "Fatou B.",
      location: "Dakar",
    },
  ];

  return (
    <section className="py-24 bg-background texture-overlay">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <p className="font-accent text-sm uppercase tracking-[0.2em] text-secondary mb-3">
            {t("Ce qu'ils disent", "What They Say")}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            {t("Témoignages", "Testimonials")}
          </h2>
        </motion.div>

        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="flex-shrink-0 w-80 md:w-96 snap-center bg-card rounded-2xl p-8 border border-border"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={16} className="text-secondary fill-secondary" />
                ))}
              </div>
              <p className="font-body text-foreground/90 mb-6 leading-relaxed italic">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-heading text-primary font-bold">
                  {review.name[0]}
                </div>
                <div>
                  <div className="font-accent text-sm font-semibold">{review.name}</div>
                  <div className="font-accent text-xs text-muted-foreground">{review.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
