import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";
import { motion } from "motion/react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-white to-sky-50" />

      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-sky-100/60 rounded-full blur-3xl" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230d9488' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <CheckCircle2 className="w-4 h-4" />
              Trusted by 500+ Businesses Across India
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Hindustan <span className="text-teal-600">Marketing</span>
              <br />
              Enterprises
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Trusted Hygiene, Chemical &amp; Hospitality Solutions for Modern
              Businesses. Premium quality products delivered to your doorstep.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-teal-600 hover:bg-teal-700 text-white gap-2 shadow-lg shadow-teal-200"
                data-ocid="hero.primary_button"
                onClick={() =>
                  document
                    .getElementById("products")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <ShoppingBag className="w-5 h-5" />
                Shop Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-green-500 text-green-700 hover:bg-green-50"
                data-ocid="hero.secondary_button"
                asChild
              >
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="w-5 h-5" />
                  Bulk Order on WhatsApp
                </a>
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="gap-2 text-teal-700 hover:bg-teal-50"
                data-ocid="hero.secondary_button"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <FileText className="w-5 h-5" />
                Get Quote
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12">
              {[
                { value: "500+", label: "Business Clients" },
                { value: "50+", label: "Product Variants" },
                { value: "10+", label: "Years Experience" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold font-display text-teal-700">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Main card */}
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-border">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      img: "/assets/generated/sanitizer-bottle.dim_400x400.png",
                      name: "Hand Sanitizer",
                      price: "₹299",
                    },
                    {
                      img: "/assets/generated/cleaning-spray.dim_400x400.png",
                      name: "Cleaning Spray",
                      price: "₹189",
                    },
                    {
                      img: "/assets/generated/hospitality-kit.dim_400x400.png",
                      name: "Hospitality Kit",
                      price: "₹549",
                    },
                    {
                      img: "/assets/generated/hand-wash.dim_400x400.png",
                      name: "Hand Wash",
                      price: "₹249",
                    },
                  ].map((p) => (
                    <div
                      key={p.name}
                      className="bg-teal-50/60 rounded-xl p-3 text-center"
                    >
                      <img
                        src={p.img}
                        alt={p.name}
                        className="w-16 h-16 object-contain mx-auto mb-2"
                      />
                      <p className="text-xs font-medium text-foreground">
                        {p.name}
                      </p>
                      <p className="text-sm font-bold text-teal-600">
                        {p.price}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between bg-teal-600 text-white rounded-xl px-4 py-3">
                  <span className="text-sm font-medium">
                    Free Delivery on Bulk Orders
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                ISO Certified
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white border border-border rounded-xl px-4 py-2 shadow-lg">
                <div className="text-xs text-muted-foreground">
                  Trusted Since
                </div>
                <div className="font-bold text-teal-700">2014</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
