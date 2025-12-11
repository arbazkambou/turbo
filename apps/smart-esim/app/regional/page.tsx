import CountryRegionNavigation from "@/components/features/packages/CountryRegionNavigation";
import RegionsWithDataOnly from "@/components/features/packages/RegionsWithDataOnly";
import EmailReceive from "@/components/presentational/EmailReceive";
import WhyRegionalEsim from "@/components/presentational/WhyRegionalEsim";
import Accordions from "@/components/ui/accordion/Accordions";
import AdvantagesCard from "@/components/ui/cards/AdvantagesCard";
import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import FAQSection from "@/components/ui/sections/FAQsSection";
import Reviews from "@/components/ui/sections/Reviews";
import { accordionsData, regionalPageFeaturesData } from "@/constants/UIData";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { Suspense } from "react";
import { Metadata } from "next";
import { seoData } from "@/lib/seo/seoConfig";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.regionalEsim;
}

function Page() {
  const dataOnlyLinks = [
    {
      label: "Local eSIMs",
      href: "/esim/",
    },
    {
      label: "Regional eSIMs",
      href: "/regional/",
    },
    {
      label: "Global eSIMs",
      href: "/global/",
    },
  ];

  return (
    <>
      <CountryRegionsHero
        heading="Search Your Next Destination"
        description="Visiting a Country? Planning a Trip to the whole Region? Having a World Tour Dream Coming true? Buy an International eSIM to get connectivity freedom!"
      />

      {/* Local, Regional and Global pages links for data only and data voice packages */}
      <CountryRegionNavigation tabsLinks={dataOnlyLinks} />

      {/* Regional data only packages  */}
      <section className="container mt-16">
        <div>
          <h2 className="text-center font-montserrat text-h2-base font-600 leading-normal md:text-h2-md xl:text-start xl:text-h2-xl">
            Discover Regional eSIM Options In different Regions
          </h2>
        </div>

        <Suspense
          fallback={
            <section className="mt-16 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 20 }).map((item, index) => (
                <Skeleton className="h-[200px] w-full" key={index} />
              ))}
            </section>
          }
        >
          <section className="mt-16">
            <RegionsWithDataOnly />
          </section>
        </Suspense>
      </section>

      {/* advantages card  */}
      <section className="container mt-16">
        <h2 className="text-center font-montserrat text-h2-base font-600 md:text-h2-md xl:text-start xl:text-h2-xl">
          Benefits & Features of Regional eSIMs
        </h2>
        <div className="mt-16 grid gap-x-[4rem] gap-y-[4rem] md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {regionalPageFeaturesData.map((item, index) => (
            <AdvantagesCard key={index} cardData={item} index={index} />
          ))}
        </div>
      </section>

      {/* why choose section  */}
      <WhyRegionalEsim />

      <FAQSection title="Frequently asked questions">
        <Accordions accordions={accordionsData.regionalPage} />
      </FAQSection>

      <EmailReceive />
      <Reviews />
    </>
  );
}

export default Page;
