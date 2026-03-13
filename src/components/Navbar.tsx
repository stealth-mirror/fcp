import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, GraduationCap, Gift, FileText, Rocket, Radio, Compass, Globe, BookOpen, List, Layout, Palette, Scale, Users, Hammer, Heart, Building2, Mail, Newspaper, Calculator, PieChart, FolderOpen, Kanban, Sparkles } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const mainNavLinks = [
  { label: "For Founders", href: "/investors" },
  { label: "For Investors", href: "/for-investors" },
  { label: "Pricing", href: "/pricing" },
  { label: "Membership", href: "/membership" },
];

const resourcesDropdown = {
  premium: {
    title: "PREMIUM RESOURCES",
    items: [
      { icon: GraduationCap, label: "Masterclass", href: "/masterclass" },
      { icon: Gift, label: "$2M Perks", href: "/perks" },
      { icon: FileText, label: "Deck Template", href: "/deck-template" },
      { icon: Sparkles, label: "Deck Review", href: "/deck-review" },
    ],
  },
  open: {
    title: "OPEN RESOURCES",
    items: [
      { icon: Rocket, label: "Fundability", href: "/fundability-quiz" },
      { icon: Compass, label: "OpenFlow", href: "/open-flow" },
      { icon: Radio, label: "Podcast", href: "/podcast" },
      { icon: Users, label: "LP Navigator", href: "/lp-navigator" },
      { icon: Globe, label: "OpenMap", href: "/success-map" },
      { icon: BookOpen, label: "Ebook", href: "/ebook" },
      { icon: List, label: "Investor Lists", href: "/vc-sheet" },
      { icon: Layout, label: "OpenDeck", href: "/open-deck" },
      { icon: Palette, label: "Deck Designers", href: "/deck-designers" },
      { icon: Scale, label: "Startup Lawyers", href: "/startup-lawyers" },
      { icon: Users, label: "Fundraisers", href: "/fundraisers" },
      { icon: Hammer, label: "MVP Builders", href: "/mvp-builders" },
      { icon: Kanban, label: "Fundraising CRM", href: "/fundraising-crm" },
      { icon: Scale, label: "SAFE Generator", href: "/safe-generator" },
      { icon: Calculator, label: "Raise Calculator", href: "/raise-calculator" },
      { icon: PieChart, label: "Round Simulator", href: "/round-simulator" },
      { icon: FolderOpen, label: "Data Room", href: "/data-room" },
    ],
  },
  about: {
    title: "ABOUT US",
    items: [
      { icon: Heart, label: "Wall of Love", href: "/wall-of-love" },
      { icon: Building2, label: "About", href: "/about" },
      { icon: Mail, label: "Newsletter", href: "/newsletter" },
      { icon: Newspaper, label: "Blog", href: "/resources" },
    ],
  },
};

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setResourcesOpen(false);
    setMobileOpen(false);
    setMobileResourcesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-14 items-center justify-between px-4 sm:h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary sm:h-8 sm:w-8">
            <span className="font-heading text-xs font-bold text-primary-foreground sm:text-sm">FB</span>
          </div>
          <span className="font-heading text-lg font-bold text-foreground sm:text-xl">
            Fund<span className="text-primary">Bridge</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-4 lg:flex xl:gap-6">
          {mainNavLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`text-sm font-medium transition-colors hover:text-foreground ${
                location.pathname === link.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Resources dropdown trigger */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setResourcesOpen(!resourcesOpen)}
              className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-foreground ${
                resourcesOpen ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Resources
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${resourcesOpen ? "rotate-180" : ""}`} />
            </button>

            {resourcesOpen && (
              <div className="absolute right-0 top-full mt-3 w-[520px] rounded-xl border border-border bg-card p-5 shadow-xl animate-fade-in">
                {/* Premium */}
                <div className="mb-4">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {resourcesDropdown.premium.title}
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {resourcesDropdown.premium.items.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                      >
                        <item.icon className="h-4 w-4 text-primary" />
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="my-3 border-t border-border" />

                {/* Open */}
                <div className="mb-4">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {resourcesDropdown.open.title}
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {resourcesDropdown.open.items.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                      >
                        <item.icon className="h-4 w-4 text-muted-foreground" />
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="my-3 border-t border-border" />

                {/* About */}
                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {resourcesDropdown.about.title}
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {resourcesDropdown.about.items.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                      >
                        <item.icon className="h-4 w-4 text-muted-foreground" />
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-2 lg:flex sm:gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/login">Log in</Link>
          </Button>
          <Button variant="hero" size="sm" asChild>
            <Link to="/signup">Join for free →</Link>
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-border bg-card p-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {mainNavLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${location.pathname === link.href ? "text-primary bg-secondary" : "text-muted-foreground"}`}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Resources accordion */}
            <button
              onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground"
            >
              Resources
              <ChevronDown className={`h-4 w-4 transition-transform ${mobileResourcesOpen ? "rotate-180" : ""}`} />
            </button>

            {mobileResourcesOpen && (
              <div className="ml-2 space-y-3 border-l-2 border-border pl-3">
                {Object.values(resourcesDropdown).map((section) => (
                  <div key={section.title}>
                    <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      {section.title}
                    </p>
                    <div className="space-y-0.5">
                      {section.items.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-foreground hover:bg-secondary"
                        >
                          <item.icon className="h-3.5 w-3.5 text-muted-foreground" />
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-2 pt-3 border-t border-border mt-2">
              <Button variant="ghost" size="sm" className="flex-1" asChild>
                <Link to="/login" onClick={() => setMobileOpen(false)}>Log in</Link>
              </Button>
              <Button variant="hero" size="sm" className="flex-1" asChild>
                <Link to="/signup" onClick={() => setMobileOpen(false)}>Join free →</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
