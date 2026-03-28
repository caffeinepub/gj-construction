import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, MessageCircle, ShoppingCart, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const products = [
  {
    id: 1,
    name: "Hand Sanitizer 500ml",
    price: 299,
    category: "Sanitizers",
    image: "/assets/generated/sanitizer-bottle.dim_400x400.png",
    badge: "Best Seller",
    badgeColor: "bg-teal-100 text-teal-700",
    description: "WHO-formulated 70% isopropyl alcohol gel sanitizer",
  },
  {
    id: 2,
    name: "Cleaning Spray 750ml",
    price: 189,
    category: "Chemicals",
    image: "/assets/generated/cleaning-spray.dim_400x400.png",
    badge: "Popular",
    badgeColor: "bg-sky-100 text-sky-700",
    description: "All-purpose multi-surface cleaning spray",
  },
  {
    id: 3,
    name: "Hospitality Amenities Kit",
    price: 549,
    category: "Hospitality",
    image: "/assets/generated/hospitality-kit.dim_400x400.png",
    badge: "Premium",
    badgeColor: "bg-purple-100 text-purple-700",
    description: "Complete hotel amenities set with 6 products",
  },
  {
    id: 4,
    name: "Floor Cleaner 2L",
    price: 399,
    category: "Chemicals",
    image: "/assets/generated/floor-cleaner.dim_400x400.png",
    badge: "Bulk Deal",
    badgeColor: "bg-orange-100 text-orange-700",
    description: "Industrial-strength phenyl-based floor cleaner",
  },
  {
    id: 5,
    name: "Premium Hand Wash 300ml",
    price: 249,
    category: "Sanitizers",
    image: "/assets/generated/hand-wash.dim_400x400.png",
    badge: "New",
    badgeColor: "bg-emerald-100 text-emerald-700",
    description: "Moisturising liquid hand wash with natural extracts",
  },
  {
    id: 6,
    name: "Dishwash Liquid 1L",
    price: 179,
    category: "Cleaning",
    image: "/assets/generated/dish-wash.dim_400x400.png",
    badge: "Value Pack",
    badgeColor: "bg-yellow-100 text-yellow-700",
    description: "Grease-cutting dish washing liquid, lemon fragrance",
  },
];

const categories = [
  "All",
  "Sanitizers",
  "Chemicals",
  "Hospitality",
  "Cleaning",
];

export default function ProductShowcase() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartItems, setCartItems] = useState<number[]>([]);

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const handleAddToCart = (id: number, name: string) => {
    setCartItems((prev) => [...prev, id]);
    toast.success(`${name} added to cart!`, { icon: "🛒" });
  };

  const handleBuyNow = (name: string) => {
    toast.success(`Proceeding to checkout for ${name}`, { icon: "⚡" });
  };

  return (
    <section id="products" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Our Products
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Premium Hygiene Solutions
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Sourced from certified manufacturers, our products meet the highest
            quality and safety standards.
          </p>
        </motion.div>

        <div
          className="flex flex-wrap justify-center gap-2 mb-10"
          data-ocid="products.tab"
        >
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              data-ocid="products.tab"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-teal-600 text-white shadow-md"
                  : "bg-white border border-border text-foreground/70 hover:border-teal-400 hover:text-teal-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              data-ocid={`products.item.${i + 1}`}
              className="bg-white rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden group"
            >
              <div className="relative bg-gradient-to-br from-slate-50 to-teal-50/30 p-8 flex items-center justify-center h-52">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-36 w-36 object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <span
                  className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full ${product.badgeColor}`}
                >
                  {product.badge}
                </span>
              </div>

              <div className="p-5">
                <Badge variant="secondary" className="text-xs mb-2">
                  {product.category}
                </Badge>
                <h3 className="font-semibold text-foreground mb-1">
                  {product.name}
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  {product.description}
                </p>
                <div className="text-2xl font-bold text-teal-700 mb-4">
                  ₹{product.price}
                </div>

                <div className="flex flex-col gap-2">
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-1.5 text-xs"
                      data-ocid={`products.secondary_button.${i + 1}`}
                      onClick={() => handleAddToCart(product.id, product.name)}
                    >
                      {cartItems.includes(product.id) ? (
                        <CheckCircle className="w-3.5 h-3.5 text-teal-600" />
                      ) : (
                        <ShoppingCart className="w-3.5 h-3.5" />
                      )}
                      {cartItems.includes(product.id) ? "Added" : "Add to Cart"}
                    </Button>
                    <Button
                      size="sm"
                      className="gap-1.5 text-xs bg-teal-600 hover:bg-teal-700"
                      data-ocid={`products.primary_button.${i + 1}`}
                      onClick={() => handleBuyNow(product.name)}
                    >
                      <Zap className="w-3.5 h-3.5" />
                      Buy Now
                    </Button>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="gap-1.5 text-xs text-green-700 hover:bg-green-50 hover:text-green-800 border border-green-200"
                    data-ocid={`products.secondary_button.${i + 1}`}
                    asChild
                  >
                    <a
                      href={`https://wa.me/919999999999?text=I'm interested in bulk order for ${encodeURIComponent(product.name)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Bulk Order
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
