import { PublicShell } from "@/components/PublicShell";
import { HeroSection } from "@/components/HeroSection";
import { CategoriesSection } from "@/components/CategoriesSection";
import { FeaturedProductsSection } from "@/components/FeaturedProductsSection";
import { AboutAndWhySection } from "@/components/AboutAndWhySection";
import { SupplyEnquirySection } from "@/components/SupplyEnquirySection";
import { HomeContactPreview } from "@/components/HomeContactPreview";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <PublicShell>
      <HeroSection />
      <CategoriesSection />
      <FeaturedProductsSection />
      <AboutAndWhySection />
      <SupplyEnquirySection />
      <HomeContactPreview />
    </PublicShell>
  );
}
