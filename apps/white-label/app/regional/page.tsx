import CountryRegionNavigation from "@/components/features/packages/CountryRegionNavigation";
import RegionsWithDataOnly from "@/components/features/packages/RegionsWithDataOnly";
import EmailReceive from "@/components/presentational/EmailReceive";
import WhyRegionalEsim from "@/components/presentational/WhyRegionalEsim";
import Accordions from "@/components/ui/accordion/Accordions";
import AdvantagesCard from "@/components/ui/cards/AdvantagesCard";
import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import FAQSection from "@/components/ui/sections/FAQsSection";
import Reviews from "@/components/ui/sections/Reviews";
import {
  regionalPageFeaturesData,
  regionalReviews,
} from "@/constants/UIData";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { Suspense } from "react";
import regionalHero from "@/assets/images/regionalHero.png";
import { Metadata } from "next";
import { seoData } from "@/lib/seo/seoConfig";
import { regionalAccordionsData } from "@/constants/AccordionData";
import AppInstall from "@/components/ui/sections/AppInstall";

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
        heading={
          <>
            Regional eSIM: Your Travel & Business
            <span className="mt-2 inline xl:block">Connection</span>
          </>
        }
        description="eSIM - Fast and Affordable mode of Connectivity"
        imageSrc={regionalHero}
      />

      {/* Local, Regional and Global pages links for data only and data voice packages */}
      <CountryRegionNavigation tabsLinks={dataOnlyLinks} />

      {/* Regional data only packages  */}
      <section className="container mt-16">
        <div>
          <h2 className="text-center font-montserrat text-h2-base font-600 leading-normal md:text-h2-md xl:text-start xl:text-h2-xl">
            Discover Regional eSIM{" "}
            <div className="mt-1 inline xl:block">
              Options In different Regions
            </div>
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
          {/* just a wrapper to fetch regions that have data only packages  */}
          <RegionsWithDataOnly />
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
        <Accordions accordions={regionalAccordionsData} />
      </FAQSection>

      <EmailReceive />
      <Reviews
        reviews={regionalReviews}
      />
      <AppInstall />
    </>
  );
}

export default Page;
