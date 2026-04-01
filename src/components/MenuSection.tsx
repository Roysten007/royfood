import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { Star, Plus, Minus, X, Smartphone, Wallet, ArrowRight } from "lucide-react";
import { toast } from "sonner";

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
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [step, setStep] = useState<"quantity" | "payment">("quantity");
  const [paymentMethod, setPaymentMethod] = useState<"momo" | "cash" | null>(null);

  const handleOrder = () => {
    if (!selectedDish || !paymentMethod) return;
    
    const message = `Bonjour RoyFood, je voudrais commander:\n🍽️ ${quantity}x ${selectedDish.name}\n💰 Prix unitaire: ${selectedDish.price}\n💳 Mode de paiement: ${paymentMethod === 'momo' ? 'Mobile Money' : 'À la livraison'}\n\nMerci de me confirmer ma commande.`;
    const whatsappUrl = `https://wa.me/22943405361?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    setSelectedDish(null);
    setPaymentMethod(null);
    setStep("quantity");
  };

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
                  <button 
                    onClick={() => {
                      setSelectedDish(dish);
                      setQuantity(1);
                      setStep("quantity");
                      setPaymentMethod(null);
                    }}
                    className="font-accent text-sm px-4 py-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    {t("Ajouter", "Add")}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {selectedDish && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-card border border-border p-6 rounded-2xl max-w-sm w-full relative shadow-2xl"
            >
              <button 
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground bg-muted w-8 h-8 rounded-full flex items-center justify-center transition-colors"
              >
                <X size={16} />
              </button>
              
              <h3 className="font-heading text-xl font-bold mb-2 pr-8">{selectedDish.name}</h3>
              
              {step === "quantity" ? (
                <>
                  <p className="text-sm text-muted-foreground mb-6">{t("Combien de plats souhaitez-vous ?", "How many dishes would you like?")}</p>
                  
                  <div className="flex items-center justify-between mb-8 bg-muted/50 rounded-full p-2 border border-border">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-12 rounded-full bg-card shadow-sm flex items-center justify-center hover:text-primary focus:outline-none transition-colors"
                    >
                      <Minus size={20} />
                    </button>
                    <span className="font-accent text-2xl font-bold">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-12 h-12 rounded-full bg-card shadow-sm flex items-center justify-center hover:text-primary focus:outline-none transition-colors"
                    >
                      <Plus size={20} />
                    </button>
                  </div>

                  <button 
                    onClick={() => setStep("payment")}
                    className="w-full font-accent py-4 rounded-full bg-primary text-primary-foreground hover:brightness-110 transition-all font-bold text-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                  >
                    {t("Continuer", "Continue")} <ArrowRight size={18} />
                  </button>
                </>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground mb-6">{t("Choisissez votre mode de paiement", "Choose your payment method")}</p>
                  
                  <div className="flex flex-col gap-3 mb-8">
                    <button
                      onClick={() => setPaymentMethod("momo")}
                      className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
                        paymentMethod === "momo" ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className={`p-3 rounded-full ${paymentMethod === "momo" ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>
                        <Smartphone size={20} />
                      </div>
                      <div>
                        <div className="font-accent font-bold">Mobile Money</div>
                        <div className="text-xs text-muted-foreground">Moov ou MTN (+229)</div>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => setPaymentMethod("cash")}
                      className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
                        paymentMethod === "cash" ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className={`p-3 rounded-full ${paymentMethod === "cash" ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>
                        <Wallet size={20} />
                      </div>
                      <div>
                        <div className="font-accent font-bold">À la livraison</div>
                        <div className="text-xs text-muted-foreground">Paiement en espèces</div>
                      </div>
                    </button>
                  </div>

                  <button 
                    onClick={handleOrder}
                    disabled={!paymentMethod}
                    className="w-full font-accent py-4 rounded-full bg-primary text-primary-foreground hover:brightness-110 transition-all font-bold text-lg shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {t("Commander via WhatsApp", "Order on WhatsApp")}
                  </button>
                </>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MenuSection;
