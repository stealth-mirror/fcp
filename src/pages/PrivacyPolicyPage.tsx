import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const sections = [
  { title: "1. Information We Collect", content: "We collect information you provide directly, such as your name, email address, company details, and fundraising preferences when you create an account. We also automatically collect usage data including IP address, browser type, pages visited, and interaction patterns to improve our platform." },
  { title: "2. How We Use Your Information", content: "We use your information to provide and improve our services, match you with relevant investors or startups, send you updates and resources, process transactions, and ensure platform security. We never sell your personal data to third parties." },
  { title: "3. Data Sharing & Disclosure", content: "We share your information only with your consent, with service providers who help us operate the platform (e.g., hosting, analytics), when required by law, or to protect rights and safety. Investor profiles are shared with founders only when both parties express mutual interest." },
  { title: "4. Data Security", content: "We implement industry-standard security measures including encryption in transit and at rest, regular security audits, access controls, and secure data centers. While no system is 100% secure, we take reasonable precautions to protect your information." },
  { title: "5. Your Rights & Choices", content: "You can access, update, or delete your personal information at any time through your account settings. You can opt out of marketing emails, request data export, or request account deletion by contacting us at privacy@fundbridge.com." },
  { title: "6. Cookies & Tracking", content: "We use cookies and similar technologies for authentication, preferences, analytics, and performance optimization. You can manage cookie preferences through your browser settings. Essential cookies are required for the platform to function." },
  { title: "7. Data Retention", content: "We retain your data for as long as your account is active or as needed to provide services. After account deletion, we remove personal data within 30 days, except where retention is required by law or for legitimate business purposes." },
  { title: "8. International Data Transfers", content: "Your data may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place, including standard contractual clauses and compliance with applicable data protection regulations." },
  { title: "9. Changes to This Policy", content: "We may update this policy periodically. We will notify you of significant changes via email or platform notification. Continued use of FundBridge after changes constitutes acceptance of the updated policy." },
  { title: "10. Contact Us", content: "For privacy-related questions or concerns, contact our Data Protection Officer at privacy@fundbridge.com or write to us at FundBridge Inc., 548 Market St, Suite 36879, San Francisco, CA 94104." },
];

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="gradient-surface py-16 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="mb-4 font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">Privacy Policy</h1>
            <p className="text-muted-foreground">Last updated: March 1, 2026</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl space-y-8">
            <p className="text-muted-foreground sm:text-lg">
              At FundBridge, we take your privacy seriously. This policy explains how we collect, use, and protect your personal information when you use our platform.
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

export default PrivacyPolicyPage;
