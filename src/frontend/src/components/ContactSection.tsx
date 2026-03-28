import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", question: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.question) {
      toast.error("Please fill in all fields");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Message sent! We'll get back to you within 24 hours.", {
      duration: 5000,
    });
    setForm({ name: "", email: "", question: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Contact Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Get in Touch With Us
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Have a question or ready to place a bulk order? Reach out and our
            team will respond promptly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                Hindustan Marketing Enterprises
              </h3>
              <p className="text-muted-foreground">
                Your trusted partner for hygiene, chemical, and hospitality
                solutions across India.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+91 99999 99999",
                  href: "tel:+919999999999",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: "info@hmenterprises.in",
                  href: "mailto:info@hmenterprises.in",
                },
                {
                  icon: MapPin,
                  label: "City",
                  value: "Mumbai, Maharashtra, India",
                  href: "#",
                },
              ].map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-start gap-4 p-4 bg-white border border-border rounded-xl hover:border-teal-300 hover:shadow-card transition-all group"
                >
                  <div className="w-10 h-10 bg-teal-100 text-teal-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                    <info.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium">
                      {info.label}
                    </div>
                    <div className="font-semibold text-foreground">
                      {info.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
              <h4 className="font-semibold text-green-800 mb-1">
                Prefer WhatsApp?
              </h4>
              <p className="text-sm text-green-700 mb-4">
                Get instant responses for bulk order enquiries.
              </p>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
                data-ocid="contact.secondary_button"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-border rounded-2xl p-8 shadow-card"
              data-ocid="contact.modal"
            >
              <h3 className="font-semibold text-lg text-foreground mb-6">
                Send Us a Message
              </h3>

              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="e.g. Rahul Sharma"
                    value={form.name}
                    onChange={handleChange}
                    data-ocid="contact.input"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="e.g. rahul@company.com"
                    value={form.email}
                    onChange={handleChange}
                    data-ocid="contact.input"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="question">Your Question / Message</Label>
                  <Textarea
                    id="question"
                    name="question"
                    placeholder="Tell us about your requirements, product enquiry, or bulk order details..."
                    value={form.question}
                    onChange={handleChange}
                    data-ocid="contact.textarea"
                    rows={5}
                    className="resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-11 bg-teal-600 hover:bg-teal-700 gap-2"
                  data-ocid="contact.submit_button"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : submitted ? (
                    <span>✓ Message Sent!</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
