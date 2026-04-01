import { useLang } from "@/contexts/LanguageContext";
import { Instagram, Facebook, MessageCircle } from "lucide-react";

const Footer = () => {
  const { t } = useLang();

  const links = [
    { href: "#menu", label: t("La Carte", "Menu") },
    { href: "#reservation", label: t("Réservation", "Reservation") },
    { href: "#gallery", label: t("Galerie", "Gallery") },
    { href: "#about", label: t("À propos", "About") },
  ];

  return (
    <footer id="contact" className="py-16 bg-card border-t border-border texture-overlay">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col items-start">
            <h3 className="font-heading text-2xl font-bold text-primary mb-2">
              Roy<span className="text-secondary">Food</span>
            </h3>
            <p className="font-accent text-sm text-muted-foreground italic">
              {t("Deux continents. Une table. Une émotion.", "Two continents. One table. One emotion.")}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col md:items-center text-left">
            <div>
              <h4 className="font-accent text-sm uppercase tracking-wider text-secondary mb-4">
                {t("Navigation", "Navigation")}
              </h4>
              <div className="flex flex-col gap-2">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="font-body text-muted-foreground hover:text-primary transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col md:items-end md:text-right">
            <div>
              <h4 className="font-accent text-sm uppercase tracking-wider text-secondary mb-4">
                Contact
              </h4>
              <div className="font-body text-sm text-muted-foreground space-y-2">
                <p>📍 Cotonou, Bénin</p>
                <p>🕐 {t("Lun-Dim", "Mon-Sun")}: 11h – 23h</p>
                <p>📞 +229 43 40 53 61</p>
              </div>

              <div className="flex gap-4 mt-6 md:justify-end">
                {[
                  { icon: Instagram, href: "#" },
                  { icon: Facebook, href: "#" },
                  { icon: MessageCircle, href: "https://wa.me/22943405361" },
                ].map(({ icon: Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center">
          <p className="font-accent text-sm text-muted-foreground">
            © 2025 RoyFood. {t("Tous droits réservés.", "All rights reserved.")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
