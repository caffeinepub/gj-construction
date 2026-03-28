import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

interface BulkInquiryModalProps {
  open: boolean;
  mode: "bulk" | "quote";
  productName?: string;
  onClose: () => void;
}

export function BulkInquiryModal({
  open,
  mode,
  productName,
  onClose,
}: BulkInquiryModalProps) {
  const { actor } = useActor();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    productInterest: productName || "",
    quantity: "",
    requirements: "",
  });

  if (!open) return null;

  const isQuote = mode === "quote";
  const set = (field: keyof typeof form, val: string) =>
    setForm((prev) => ({ ...prev, [field]: val }));

  const handleSubmit = async () => {
    if (!actor) return;
    if (!form.name || !form.phone || !form.email) {
      toast.error("Please fill required fields");
      return;
    }
    setLoading(true);
    try {
      if (isQuote) {
        await actor.requestQuote(
          form.name,
          form.company,
          form.phone,
          form.email,
          form.requirements,
        );
      } else {
        await actor.submitBulkInquiry(
          form.name,
          form.company,
          form.phone,
          form.email,
          form.productInterest,
          BigInt(form.quantity || "0"),
          "",
        );
      }
      toast.success(
        isQuote
          ? "Quote request submitted!"
          : "Bulk inquiry submitted! We'll contact you within 24 hours.",
        {
          style: {
            background: "#1a1400",
            border: "1px solid rgba(212,175,55,0.4)",
            color: "#D4AF37",
          },
        },
      );
      onClose();
    } catch {
      toast.error("Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBackdropKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
  };

  return (
    <div
      data-ocid="bulk.modal"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        background: "rgba(0,0,0,0.8)",
        backdropFilter: "blur(8px)",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={handleBackdropKey}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 520,
          background: "rgba(15,14,10,0.95)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(212,175,55,0.3)",
          borderRadius: 12,
          padding: "2.5rem",
          boxShadow: "0 0 60px rgba(212,175,55,0.1)",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "2rem",
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 26,
                fontWeight: 700,
                color: "#D4AF37",
                lineHeight: 1,
              }}
            >
              {isQuote ? "Get a Quote" : "Bulk Order Inquiry"}
            </h2>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13,
                color: "rgba(212,175,55,0.5)",
                marginTop: 6,
              }}
            >
              {isQuote ? "Tell us your requirements" : "Request bulk pricing"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-ocid="bulk.close_button"
            style={{
              background: "transparent",
              border: "none",
              color: "rgba(212,175,55,0.5)",
              cursor: "none",
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }}
          >
            <div>
              <label htmlFor="bulk-name" style={inputLabel}>
                Name *
              </label>
              <Input
                id="bulk-name"
                data-ocid="bulk.input"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="Your name"
                style={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="bulk-company" style={inputLabel}>
                Company
              </label>
              <Input
                id="bulk-company"
                data-ocid="bulk.input"
                value={form.company}
                onChange={(e) => set("company", e.target.value)}
                placeholder="Company name"
                style={inputStyle}
              />
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }}
          >
            <div>
              <label htmlFor="bulk-phone" style={inputLabel}>
                Phone *
              </label>
              <Input
                id="bulk-phone"
                data-ocid="bulk.input"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                placeholder="+91 XXXXX XXXXX"
                style={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="bulk-email" style={inputLabel}>
                Email *
              </label>
              <Input
                id="bulk-email"
                data-ocid="bulk.input"
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="you@company.com"
                style={inputStyle}
              />
            </div>
          </div>

          {!isQuote && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
              }}
            >
              <div>
                <label htmlFor="bulk-product" style={inputLabel}>
                  Product Interest
                </label>
                <Input
                  id="bulk-product"
                  data-ocid="bulk.input"
                  value={form.productInterest}
                  onChange={(e) => set("productInterest", e.target.value)}
                  placeholder="Product name"
                  style={inputStyle}
                />
              </div>
              <div>
                <label htmlFor="bulk-qty" style={inputLabel}>
                  Quantity (units)
                </label>
                <Input
                  id="bulk-qty"
                  data-ocid="bulk.input"
                  type="number"
                  value={form.quantity}
                  onChange={(e) => set("quantity", e.target.value)}
                  placeholder="e.g. 500"
                  style={inputStyle}
                />
              </div>
            </div>
          )}

          {isQuote && (
            <div>
              <label htmlFor="bulk-req" style={inputLabel}>
                Requirements
              </label>
              <Textarea
                id="bulk-req"
                data-ocid="bulk.textarea"
                value={form.requirements}
                onChange={(e) => set("requirements", e.target.value)}
                placeholder="Describe your requirements in detail..."
                rows={4}
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            data-ocid="bulk.submit_button"
            style={{
              marginTop: "0.5rem",
              padding: "0.85rem",
              background: loading
                ? "rgba(212,175,55,0.3)"
                : "linear-gradient(135deg, #D4AF37, #FFD700)",
              color: "#0a0a0a",
              border: "none",
              borderRadius: 6,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: loading ? "default" : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              boxShadow: loading ? "none" : "0 0 24px rgba(212,175,55,0.4)",
              transition: "all 0.3s",
              width: "100%",
            }}
          >
            {loading && (
              <Loader2
                size={16}
                style={{ animation: "spin 1s linear infinite" }}
              />
            )}
            {loading
              ? "Submitting..."
              : isQuote
                ? "Request Quote"
                : "Submit Inquiry"}
          </button>
        </div>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(212,175,55,0.2)",
  borderRadius: 6,
  color: "#D4AF37",
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontSize: 13,
};

const inputLabel: React.CSSProperties = {
  display: "block",
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontSize: 11,
  color: "rgba(212,175,55,0.6)",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  marginBottom: 6,
};
