import { useLang } from "@/contexts/LanguageContext";
import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const { t } = useLang();

  return (
    <a
      href="https://wa.me/22900000000"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-secondary-foreground px-5 py-3 rounded-full shadow-lg hover:brightness-110 transition-all animate-whatsapp-pulse"
      title={t("Réserver via WhatsApp", "Book via WhatsApp")}
    >
      <MessageCircle size={22} />
      <span className="hidden md:inline font-accent text-sm font-semibold">
        {t("Réserver via WhatsApp", "Book via WhatsApp")}
      </span>
    </a>
  );
};

export default WhatsAppButton;
