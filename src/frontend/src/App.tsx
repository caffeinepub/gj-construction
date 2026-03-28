import { Toaster } from "@/components/ui/sonner";
import AboutUs from "./components/AboutUs";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import ProductShowcase from "./components/ProductShowcase";
import WhyChooseUs from "./components/WhyChooseUs";

export default function App() {
  return (
    <div className="min-h-screen bg-background font-body">
      <Toaster position="top-right" />
      <Navbar />
      <main>
        <HeroSection />
        <AboutUs />
        <ProductShowcase />
        <WhyChooseUs />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
