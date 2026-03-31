import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const { lang, toggle, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#menu", label: t("La Carte", "Menu") },
    { href: "#about", label: t("Notre Histoire", "Our Story") },
    { href: "#gallery", label: t("Galerie", "Gallery") },
    { href: "#reservation", label: t("Réservation", "Reservation") },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <a href="#" className="font-heading text-2xl md:text-3xl font-bold text-primary">
          Roy<span className="text-secondary">Food</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-accent text-sm uppercase tracking-wider text-foreground/80 hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggle}
            className="font-accent text-sm px-3 py-1 rounded-full border border-border hover:border-primary transition-colors"
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
          <a
            href="#reservation"
            className="hidden md:inline-block font-accent text-sm px-5 py-2 rounded-full bg-primary text-primary-foreground hover:bg-terracotta-light transition-colors"
          >
            {t("Réserver", "Book")}
          </a>
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-background/95 backdrop-blur-md border-t border-border"
        >
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="font-accent text-lg text-foreground/80 hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={() => setMobileOpen(false)}
              className="font-accent text-center px-5 py-3 rounded-full bg-primary text-primary-foreground"
            >
              {t("Réserver une table", "Book a Table")}
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
