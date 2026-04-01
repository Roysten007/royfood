import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Send } from "lucide-react";
import { toast } from "sonner";

const NewsletterSection = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success(t("Merci pour votre abonnement !", "Thanks for subscribing!"));
    setEmail("");
  };

  return (
    <section className="py-16 bg-background border-y border-border">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="max-w-xl mx-auto text-center"
        >
          <h3 className="font-heading text-2xl font-bold mb-3">
            {t("Restez connecté", "Stay Connected")}
          </h3>
          <p className="font-body text-muted-foreground mb-6">
            {t(
              "Recevez nos menus du jour, offres spéciales et événements en avant-première.",
              "Get our daily specials, exclusive offers and events first."
            )}
          </p>
          <form className="flex gap-3" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 bg-card border border-border rounded-full px-6 py-3 font-body text-foreground focus:outline-none focus:border-secondary transition-colors"
            />
            <button
              type="submit"
              className="flex items-center gap-2 font-accent px-6 py-3 rounded-full bg-secondary text-secondary-foreground hover:brightness-110 transition-all"
            >
              <Send size={16} />
              {t("S'abonner", "Subscribe")}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
