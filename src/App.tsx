import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MockAuthProvider } from "@/contexts/MockAuthContext";
import MockToggle from "@/components/MockToggle";
import Index from "./pages/Index";
import InvestorsPage from "./pages/InvestorsPage";
import InvestorProfilePage from "./pages/InvestorProfilePage";
import ForInvestorsPage from "./pages/ForInvestorsPage";
import PricingPage from "./pages/PricingPage";
import ResourcesPage from "./pages/ResourcesPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import FundabilityQuizPage from "./pages/FundabilityQuizPage";
import CapTablePage from "./pages/CapTablePage";
import SuccessMapPage from "./pages/SuccessMapPage";
import DealRoomPage from "./pages/DealRoomPage";
import VCSheetPage from "./pages/VCSheetPage";
import SheetDetailPage from "./pages/SheetDetailPage";
import MembershipPage from "./pages/MembershipPage";
import AboutPage from "./pages/AboutPage";
import CareersPage from "./pages/CareersPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsPage from "./pages/TermsPage";
import BlogPostPage from "./pages/BlogPostPage";
import GuideDetailPage from "./pages/GuideDetailPage";
import WebinarPage from "./pages/WebinarPage";
import MasterclassPage from "./pages/MasterclassPage";
import PerksPage from "./pages/PerksPage";
import DeckTemplatePage from "./pages/DeckTemplatePage";
import PodcastPage from "./pages/PodcastPage";
import OpenFlowPage from "./pages/OpenFlowPage";
import LPNavigatorPage from "./pages/LPNavigatorPage";
import EbookPage from "./pages/EbookPage";
import OpenDeckPage from "./pages/OpenDeckPage";
import DeckDesignersPage from "./pages/DeckDesignersPage";
import StartupLawyersPage from "./pages/StartupLawyersPage";
import FundraisersPage from "./pages/FundraisersPage";
import MVPBuildersPage from "./pages/MVPBuildersPage";
import WallOfLovePage from "./pages/WallOfLovePage";
import NewsletterPage from "./pages/NewsletterPage";
import DeckReviewPage from "./pages/DeckReviewPage";
import FundraisingCRMPage from "./pages/FundraisingCRMPage";
import SAFEGeneratorPage from "./pages/SAFEGeneratorPage";
import RaiseCalculatorPage from "./pages/RaiseCalculatorPage";
import RoundSimulatorPage from "./pages/RoundSimulatorPage";
import DataRoomPage from "./pages/DataRoomPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <MockAuthProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <MockToggle />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/investors" element={<InvestorsPage />} />
            <Route path="/investor/:id" element={<InvestorProfilePage />} />
            <Route path="/for-investors" element={<ForInvestorsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/fundability-quiz" element={<FundabilityQuizPage />} />
            <Route path="/cap-table" element={<CapTablePage />} />
            <Route path="/success-map" element={<SuccessMapPage />} />
            <Route path="/deal-room" element={<DealRoomPage />} />
            <Route path="/vc-sheet" element={<VCSheetPage />} />
            <Route path="/sheet/:slug" element={<SheetDetailPage />} />
            <Route path="/membership" element={<MembershipPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/guide/:slug" element={<GuideDetailPage />} />
            <Route path="/webinars" element={<WebinarPage />} />
            <Route path="/masterclass" element={<MasterclassPage />} />
            <Route path="/perks" element={<PerksPage />} />
            <Route path="/deck-template" element={<DeckTemplatePage />} />
            <Route path="/podcast" element={<PodcastPage />} />
            <Route path="/open-flow" element={<OpenFlowPage />} />
            <Route path="/lp-navigator" element={<LPNavigatorPage />} />
            <Route path="/ebook" element={<EbookPage />} />
            <Route path="/open-deck" element={<OpenDeckPage />} />
            <Route path="/deck-designers" element={<DeckDesignersPage />} />
            <Route path="/startup-lawyers" element={<StartupLawyersPage />} />
            <Route path="/fundraisers" element={<FundraisersPage />} />
            <Route path="/mvp-builders" element={<MVPBuildersPage />} />
            <Route path="/wall-of-love" element={<WallOfLovePage />} />
            <Route path="/newsletter" element={<NewsletterPage />} />
            <Route path="/deck-review" element={<DeckReviewPage />} />
            <Route path="/fundraising-crm" element={<FundraisingCRMPage />} />
            <Route path="/safe-generator" element={<SAFEGeneratorPage />} />
            <Route path="/raise-calculator" element={<RaiseCalculatorPage />} />
            <Route path="/round-simulator" element={<RoundSimulatorPage />} />
            <Route path="/data-room" element={<DataRoomPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </MockAuthProvider>
);

export default App;
