import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import InvestorTable from "@/components/InvestorTable";
import FeaturesSection from "@/components/FeaturesSection";
import ToolsShowcase from "@/components/ToolsShowcase";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import MembersMarquee from "@/components/MembersMarquee";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <InvestorTable />
      <FeaturesSection />
      <ToolsShowcase />
      <TestimonialsSection />
      <PricingSection />
      <MembersMarquee />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
