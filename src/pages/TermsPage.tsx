import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const sections = [
  { title: "1. Acceptance of Terms", content: "By accessing or using FundBridge, you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use the platform. These terms apply to all users, including founders, investors, and visitors." },
  { title: "2. Description of Service", content: "FundBridge provides a platform connecting founders with investors, including tools for fundraising preparation, investor discovery, deal management, and educational resources. We do not provide financial advice, investment recommendations, or guarantees of funding." },
  { title: "3. User Accounts", content: "You must provide accurate information when creating an account. You are responsible for maintaining the confidentiality of your credentials and for all activities under your account. Notify us immediately of any unauthorized access." },
  { title: "4. Acceptable Use", content: "You agree not to use FundBridge for any unlawful purpose, to harass or mislead other users, to submit false or misleading information, to attempt to access other users' accounts, or to interfere with the platform's operation." },
  { title: "5. Intellectual Property", content: "All content, features, and functionality of FundBridge are owned by FundBridge Inc. and are protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written consent." },
  { title: "6. User Content", content: "You retain ownership of content you submit to FundBridge. By submitting content, you grant us a non-exclusive, worldwide license to use, display, and distribute your content in connection with providing our services." },
  { title: "7. Payment & Subscriptions", content: "Paid features are billed in advance on a monthly or annual basis. Refunds are available within 14 days of initial purchase. We reserve the right to change pricing with 30 days' notice. Cancellation takes effect at the end of the current billing period." },
  { title: "8. Limitation of Liability", content: "FundBridge is provided 'as is' without warranties. We are not liable for any indirect, incidental, or consequential damages arising from your use of the platform, including but not limited to loss of profits, data, or business opportunities." },
  { title: "9. Termination", content: "We may suspend or terminate your account at any time for violation of these terms. You may delete your account at any time through your account settings. Upon termination, your right to use FundBridge ceases immediately." },
  { title: "10. Governing Law", content: "These terms are governed by the laws of the State of California, United States. Any disputes shall be resolved in the courts of San Francisco County, California." },
  { title: "11. Contact", content: "For questions about these Terms of Service, contact us at legal@fundbridge.com or write to FundBridge Inc., 548 Market St, Suite 36879, San Francisco, CA 94104." },
];

const TermsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="gradient-surface py-16 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="mb-4 font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">Terms of Service</h1>
            <p className="text-muted-foreground">Last updated: March 1, 2026</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl space-y-8">
            <p className="text-muted-foreground sm:text-lg">
              Please read these Terms of Service carefully before using FundBridge. By using our platform, you agree to comply with and be bound by the following terms.
            </p>
            {sections.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <h2 className="mb-3 font-heading text-lg font-bold text-foreground sm:text-xl">{s.title}</h2>
                <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">{s.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsPage;
