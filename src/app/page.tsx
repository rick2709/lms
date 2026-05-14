import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import InDemandCareers from "@/components/InDemandCareers";
import DualPromoBanner from "@/components/DualPromoBanner";
import TrustLogos from "@/components/TrustLogos";
import LaunchPoints from "@/components/LaunchPoints";
import ExploreCategories from "@/components/ExploreCategories";
import NewAndPopular from "@/components/NewAndPopular";
import IntentSelector from "@/components/IntentSelector";
import ExploreCareers from "@/components/ExploreCareers";
import OutcomesBanner from "@/components/OutcomesBanner";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden pb-[72px] md:pb-0">
      <AnnouncementBar />
      <Navbar />
      <HeroBanner />
      <InDemandCareers />
      <DualPromoBanner />
      <TrustLogos />
      <LaunchPoints />
      <ExploreCategories />
      <NewAndPopular />
      <IntentSelector />
      <ExploreCareers />
      <OutcomesBanner />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
      <MobileNav />
    </main>
  );
}
