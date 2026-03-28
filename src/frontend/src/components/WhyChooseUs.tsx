import { FlaskConical, Package, Star, ThumbsUp, Truck } from "lucide-react";
import { motion } from "motion/react";

const reasons = [
  {
    icon: Star,
    title: "Premium Quality",
    description:
      "All products are ISO-certified and tested to meet stringent quality benchmarks.",
    color: "bg-teal-600",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Same-day dispatch for orders placed before 2 PM. Pan-India delivery network.",
    color: "bg-sky-500",
  },
  {
    icon: Package,
    title: "Bulk Orders Available",
    description:
      "Attractive discounts on bulk purchases. Dedicated account manager for large clients.",
    color: "bg-emerald-500",
  },
  {
    icon: ThumbsUp,
    title: "Trusted by Businesses",
    description:
      "Over 500 hotels, hospitals, offices and factories rely on us for their hygiene needs.",
    color: "bg-blue-500",
  },
  {
    icon: FlaskConical,
    title: "Industrial-Grade Standards",
    description:
      "Products formulated for heavy-duty commercial use, not just domestic applications.",
    color: "bg-violet-500",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Why Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Choose Hindustan Marketing
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We go beyond just supplying products — we provide complete hygiene
            solutions tailored to your business.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white border border-border rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-shadow group"
            >
              <div
                className={`w-14 h-14 ${r.color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
              >
                <r.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-3">
                {r.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {r.description}
              </p>
            </motion.div>
          ))}

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl p-8 text-white flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-xl font-bold mb-3">
                Ready to place a bulk order?
              </h3>
              <p className="text-teal-100 text-sm leading-relaxed">
                Get exclusive pricing and dedicated support for your business.
              </p>
            </div>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 bg-white text-teal-700 font-semibold text-sm px-5 py-3 rounded-xl hover:bg-teal-50 transition-colors"
              data-ocid="why-us.primary_button"
            >
              Contact Us on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
