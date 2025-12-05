import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ItemsSection from "@/components/ItemsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import TeamSection from "@/components/TeamSection";
import FAQSection from "@/components/FAQSection";
import StatsSection from "@/components/StatsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <ItemsSection />
        <TestimonialsSection />
        <PricingSection />
        <TeamSection />
        <StatsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
