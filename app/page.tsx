import CourseCarouselSection from "@/src/components/CourseCarouselSection";
import EloClubSection from "@/src/components/EloClubSection";
import FAQSection from "@/src/components/FAQSection";
import FeaturedSection from "@/src/components/FeaturedSection";
import FooterSection from "@/src/components/FooterSection";
import HeroSection from "@/src/components/HeroSection";
import Navbar from "@/src/components/Navbar";
import PreFooterCTASection from "@/src/components/PreFooterCTASection";
import PrivateTrainerSection from "@/src/components/PrivateTrainerSection";
import TrustSection from "@/src/components/TrustSection";
import ResumeExamBanner from "@/src/components/Exams/ResumeExamBanner";

export default function Home() {
  return (
    <>
      <Navbar />
      <ResumeExamBanner />
      <HeroSection />
      <TrustSection />
      <FeaturedSection />
      <CourseCarouselSection />
      <PrivateTrainerSection />
      <EloClubSection />
      <FAQSection />
      <PreFooterCTASection />
      <FooterSection />
    </>
  );
}
