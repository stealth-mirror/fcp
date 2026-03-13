import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PricingSection from "@/components/PricingSection";
import MembersMarquee from "@/components/MembersMarquee";
import CTASection from "@/components/CTASection";
import FAQSection from "@/components/FAQSection";

const PricingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PricingSection />
      <MembersMarquee />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default PricingPage;
