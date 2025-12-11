import StartingPriceSection from "@/components/packages/StartingPriceSection";
import Accordions from "@/components/ui/accordion/Accordions";
import AppInstall from "@/components/ui/sections/AppInstall";
import EsimCompatible from "@/components/ui/sections/EsimCompatible";
import EsimFeatures from "@/components/ui/sections/EsimFeatures";
import EsimSteps from "@/components/ui/sections/EsimSteps";
import FAQSection from "@/components/ui/sections/FAQsSection";
import HomeHero from "@/components/ui/sections/HomeHero";
import Reviews from "@/components/ui/sections/Reviews";
import WhyEsim from "@/components/ui/sections/WhyEsim";
import { homeAccordionsData } from "@/constants/AccordionData";
import { homeReviews } from "@/constants/UIData";
import { seoData } from "@/lib/seo/seoConfig";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.home;
}

export default async function Page() {
  return (
    <>
      <HomeHero />
      <EsimFeatures />
      <StartingPriceSection />
      <EsimSteps />
      <EsimCompatible />
      <WhyEsim />
      <Reviews
        reviews={homeReviews}
        heading="What Our Customers Have to Say About Yaalo"
      />
      <FAQSection title="Frequently asked questions">
        <Accordions accordions={homeAccordionsData} />
      </FAQSection>
      <AppInstall />
    </>
  );
}
