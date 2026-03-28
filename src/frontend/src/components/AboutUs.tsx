import { Factory, FlaskConical, Hotel, Shield } from "lucide-react";
import { motion } from "motion/react";

const offerings = [
  {
    icon: Shield,
    title: "Sanitizers & Hygiene",
    description:
      "Hand sanitizers, surface disinfectants, and personal hygiene products meeting WHO standards.",
    color: "bg-teal-100 text-teal-700",
  },
  {
    icon: FlaskConical,
    title: "Cleaning Chemicals",
    description:
      "Industrial-grade cleaning solutions for floors, surfaces, glass, and specialized equipment.",
    color: "bg-sky-100 text-sky-700",
  },
  {
    icon: Hotel,
    title: "Hospitality Products",
    description:
      "Premium amenity kits, toiletries, and housekeeping supplies for hotels and resorts.",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: Factory,
    title: "Industrial Hygiene",
    description:
      "Heavy-duty industrial cleaners and hygiene solutions for manufacturing and processing plants.",
    color: "bg-blue-100 text-blue-700",
  },
];

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">
              About Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6 leading-tight">
              A Trusted Name in{" "}
              <span className="text-teal-600">Hygiene & Hospitality</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Hindustan Marketing Enterprises has been a reliable supplier of
              premium hygiene, chemical, and hospitality solutions since 2014.
              We serve hotels, hospitals, schools, offices, and industrial
              facilities across India.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our products are sourced from certified manufacturers, ensuring
              consistent quality, safety, and effectiveness. Whether you need
              routine restocking or bulk procurement, we deliver on time, every
              time.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              {[
                "ISO Certified",
                "PAN India Delivery",
                "Bulk Discounts",
                "24/7 Support",
              ].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 bg-teal-50 border border-teal-200 text-teal-700 text-sm font-medium px-3 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right icon cards */}
          <div className="grid grid-cols-2 gap-4">
            {offerings.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white border border-border rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.color}`}
                >
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
