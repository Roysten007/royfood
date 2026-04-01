import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";

const menuItems = [
  {
    day: { fr: "Lundi", en: "Monday" },
    main: { fr: "Thiéboudienne de maman", en: "Mom's Thiéboudienne" },
    specialty: { fr: "Poisson Braisé du Littoral", en: "Coastal Braised Fish" },
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop"
  },
  {
    day: { fr: "Mardi", en: "Tuesday" },
    main: { fr: "Gratin Dauphinois Maison", en: "Homemade Potato Gratin" },
    specialty: { fr: "Poulet Rôti aux Herbes", en: "Herbed Roast Chicken" },
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop"
  },
  {
    day: { fr: "Mercredi", en: "Wednesday" },
    main: { fr: "Igname Pilée royale", en: "Royal Pounded Yam" },
    specialty: { fr: "Sauce Goussi à l'Ancienne", en: "Old-school Goussi Sauce" },
    image: "https://images.unsplash.com/photo-1590133322199-6f1766023363?q=80&w=800&auto=format&fit=crop"
  },
  {
    day: { fr: "Jeudi", en: "Thursday" },
    main: { fr: "Steak Frites Signature", en: "Signature Steak & Fries" },
    specialty: { fr: "Sauce Poivre Maison", en: "Homemade Peppercorn Sauce" },
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop"
  },
  {
    day: { fr: "Vendredi", en: "Friday" },
    main: { fr: "Riz Gras à l'Africaine", en: "African Jollof-style Rice" },
    specialty: { fr: "Gambas Grillées", en: "Grilled Prawns" },
    image: "https://images.unsplash.com/photo-1567070506554-fbbad973892d?q=80&w=800&auto=format&fit=crop"
  },
  {
    day: { fr: "Samedi", en: "Saturday" },
    main: { fr: "Couscous Royal", en: "Royal Couscous" },
    specialty: { fr: "Agneau du Terroir", en: "Local Farm Lamb" },
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800&auto=format&fit=crop"
  },
  {
    day: { fr: "Dimanche", en: "Sunday" },
    main: { fr: "Brunch Brunch Buffet", en: "Brunch Buffet Special" },
    specialty: { fr: "Pâtisseries Maison", en: "Homemade Pastries" },
    image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=800&auto=format&fit=crop"
  }
];

const WeeklyMenuSection = () => {
  const { lang } = useLang();

  return (
    <section id="weekly-menu" className="py-24 bg-card/10 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-accent text-sm uppercase tracking-[0.2em] text-secondary mb-3">
            {lang === "fr" ? "Fraîcheur quotidienne" : "Daily Freshness"}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            {lang === "fr" ? "Le Menu de la Semaine" : "The Weekly Menu"}
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-secondary transition-all duration-300"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.main[lang]}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 blur-[2px] group-hover:blur-0"
                />
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-300"></div>
              </div>

              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <p className="text-secondary font-bold text-sm mb-2">{item.day[lang]}</p>
                <h3 className="font-heading text-xl font-bold mb-1">{item.main[lang]}</h3>
                <p className="text-white/70 text-sm italic">{item.specialty[lang]}</p>
              </div>

              {/* Decorative element */}
              <div className="absolute top-4 right-4 w-10 h-10 border border-secondary/30 rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform">
                <span className="text-secondary text-xs font-bold">Chef</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeeklyMenuSection;
