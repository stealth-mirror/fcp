import { Link } from "react-router-dom";
import { Twitter, Linkedin, Youtube, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card py-8 sm:py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary sm:h-8 sm:w-8">
                <span className="font-heading text-xs font-bold text-primary-foreground sm:text-sm">FB</span>
              </div>
              <span className="font-heading text-base font-bold text-foreground sm:text-lg">
                Fund<span className="text-primary">Bridge</span>
              </span>
            </div>
            <p className="mb-4 text-xs text-muted-foreground sm:text-sm">
              The fastest way to connect founders and investors.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                <Youtube className="h-4 w-4" />
              </a>
              <a href="mailto:hello@fundbridge.com" className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-heading text-xs font-semibold text-foreground sm:text-sm">For Founders</h4>
            <ul className="space-y-2 text-xs text-muted-foreground sm:text-sm">
              <li><Link to="/vc-sheet" className="transition-colors hover:text-foreground">VC Sheet</Link></li>
              <li><Link to="/fundability-quiz" className="transition-colors hover:text-foreground">Fundability Quiz</Link></li>
              <li><Link to="/cap-table" className="transition-colors hover:text-foreground">Cap Table Simulator</Link></li>
              <li><Link to="/deal-room" className="transition-colors hover:text-foreground">Deal Room</Link></li>
              <li><Link to="/success-map" className="transition-colors hover:text-foreground">Success Map</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-heading text-xs font-semibold text-foreground sm:text-sm">For Investors</h4>
            <ul className="space-y-2 text-xs text-muted-foreground sm:text-sm">
              <li><Link to="/for-investors" className="transition-colors hover:text-foreground">Investor Portal</Link></li>
              <li><Link to="/investors" className="transition-colors hover:text-foreground">Browse Startups</Link></li>
              <li><Link to="/deal-room" className="transition-colors hover:text-foreground">Live Deal Flow</Link></li>
              <li><Link to="/membership" className="transition-colors hover:text-foreground">Membership</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-heading text-xs font-semibold text-foreground sm:text-sm">Resources</h4>
            <ul className="space-y-2 text-xs text-muted-foreground sm:text-sm">
              <li><Link to="/resources" className="transition-colors hover:text-foreground">Guides & Templates</Link></li>
              <li><Link to="/blog/why-cold-emails-fail" className="transition-colors hover:text-foreground">Blog</Link></li>
              <li><Link to="/guide/fundraising-masterclass" className="transition-colors hover:text-foreground">Fundraising Masterclass</Link></li>
              <li><Link to="/webinars" className="transition-colors hover:text-foreground">Webinars</Link></li>
              <li><Link to="/pricing" className="transition-colors hover:text-foreground">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-heading text-xs font-semibold text-foreground sm:text-sm">Company</h4>
            <ul className="space-y-2 text-xs text-muted-foreground sm:text-sm">
              <li><Link to="/about" className="transition-colors hover:text-foreground">About Us</Link></li>
              <li><Link to="/careers" className="transition-colors hover:text-foreground">Careers</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-foreground">Contact</Link></li>
              <li><Link to="/privacy" className="transition-colors hover:text-foreground">Privacy Policy</Link></li>
              <li><Link to="/terms" className="transition-colors hover:text-foreground">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:mt-10 sm:flex-row">
          <p className="text-[10px] text-muted-foreground sm:text-xs">
            © 2026 FundBridge. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[10px] text-muted-foreground sm:text-xs">
            <Link to="/privacy" className="transition-colors hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="transition-colors hover:text-foreground">Terms</Link>
            <Link to="/contact" className="transition-colors hover:text-foreground">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
