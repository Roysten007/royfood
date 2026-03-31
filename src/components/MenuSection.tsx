import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Star } from "lucide-react";

import dishThieboudienne from "@/assets/dish-thieboudienne.jpg";
import dishYassa from "@/assets/dish-yassa.jpg";
import dishAlloco from "@/assets/dish-alloco.jpg";
import dishGratin from "@/assets/dish-gratin.jpg";
import dishMoules from "@/assets/dish-moules.jpg";
import dishEntrecote from "@/assets/dish-entrecote.jpg";
import dishRoyalBowl from "@/assets/dish-royal-bowl.jpg";
import dishYassaPasta from "@/assets/dish-yassa-pasta.jpg";

interface Dish {
  name: string;
  desc: string;
  price: string;
  image: string;
  signature?: boolean;
}

const MenuSection = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const categories = [
    { id: "african", label: t("Plats Africains", "African Dishes") },
    { id: "european", label: t("Plats Européens", "European Dishes") },
    { id: "fusion", label: "Fusion" },
  ];

  const [active, setActive] = useState("african");

  const dishes: Record<string, Dish[]> = {
    african: [
      {
        name: "Thiéboudienne Royale",
        desc: t(
          "Riz au poisson fumé, légumes mijotés, sauce tomate épicée",
          "Smoked fish rice, slow-cooked vegetables, spicy tomato sauce"
        ),
        price: "4,500 FCFA",
        image: dishThieboudienne,
      },
      {
        name: "Poulet Yassa Grillé",
        desc: t(
          "Marinade citron-oignon, riz parfumé, légumes sautés",
          "Lemon-onion marinade, fragrant rice, sautéed vegetables"
        ),
        price: "4,000 FCFA",
        image: dishYassa,
      },
      {
        name: "Alloco Gourmet",
        desc: t(
          "Banane plantain frite, sauce pimentée, poisson braisé",
          "Fried plantain, spicy sauce, grilled fish"
        ),
        price: "3,500 FCFA",
        image: dishAlloco,
      },
    ],
    european: [
      {
        name: "Gratin Dauphinois Maison",
        desc: t(
          "Pommes de terre fondantes, crème fraîche, gruyère doré",
          "Melting potatoes, fresh cream, golden gruyère"
        ),
        price: "5,000 FCFA",
        image: dishGratin,
      },
      {
        name: "Moules Marinières",
        desc: t(
          "Moules fraîches, vin blanc, échalotes, persil",
          "Fresh mussels, white wine, shallots, parsley"
        ),
        price: "6,500 FCFA",
        image: dishMoules,
      },
      {
        name: "Entrecôte Bordelaise",
        desc: t(
          "Pièce de bœuf, sauce au vin rouge, frites maison",
          "Beef steak, red wine sauce, homemade fries"
        ),
        price: "7,500 FCFA",
        image: dishEntrecote,
      },
    ],
    fusion: [
      {
        name: "Le Royal Bowl",
        desc: t(
          "Riz thiébou base, garniture européenne, sauce fusion maison",
          "Thiébou rice base, European garnish, house fusion sauce"
        ),
        price: "5,500 FCFA",
        image: dishRoyalBowl,
        signature: true,
      },
      {
        name: "Yassa Pasta",
        desc: t(
          "Tagliatelles fraîches, sauce yassa revisitée, poulet fermier",
          "Fresh tagliatelle, reimagined yassa sauce, farm chicken"
        ),
        price: "5,000 FCFA",
        image: dishYassaPasta,
        signature: true,
      },
    ],
  };

  return (
    <section id="menu" className="py-24 bg-card texture-overlay">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <p className="font-accent text-sm uppercase tracking-[0.2em] text-secondary mb-3">
            {t("La Carte", "The Menu")}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            {t("Nos créations", "Our creations")}
          </h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 md:gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`font-accent text-sm md:text-base px-6 py-3 rounded-full transition-all ${
                active === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dishes grid */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {dishes[active]?.map((dish, i) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-background rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {dish.signature && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-secondary text-secondary-foreground px-3 py-1 rounded-full font-accent text-xs font-semibold">
                    <Star size={12} fill="currentColor" /> Signature
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-heading text-xl font-semibold mb-2">{dish.name}</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">{dish.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-accent text-lg font-bold text-primary">{dish.price}</span>
                  <button className="font-accent text-sm px-4 py-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all">
                    {t("Ajouter", "Add")}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
