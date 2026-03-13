import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const NewsletterPage = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    toast({ title: "Thank you for subscribing! 🎉" });
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="flex min-h-[60vh] items-center justify-center py-16 sm:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
            Join <span className="text-gradient">44,000+</span> founders and investors!
          </h1>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Get the latest content and updates by FundBridge every week
          </p>

          <form onSubmit={handleSubscribe} className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row">
            <Input
              placeholder="Your email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              required
            />
            <Button variant="hero" type="submit" className="rounded-full px-6 shrink-0">
              Subscribe <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </form>

          {submitted && (
            <p className="mt-4 text-sm font-medium text-green-600">Thank you for subscribing!</p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default NewsletterPage;
