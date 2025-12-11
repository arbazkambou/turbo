import GetCountriesWithStartingPrice from "@/components/data-fetching/GetCountriesWithStartingPrice";
import CountryRegionNavigation from "@/components/features/packages/CountryRegionNavigation";
import EmailReceive from "@/components/presentational/EmailReceive";
import Accordions from "@/components/ui/accordion/Accordions";
import AdvantagesCard from "@/components/ui/cards/AdvantagesCard";
import PageTextCard from "@/components/ui/cards/PageTextCard";
import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import AppInstall from "@/components/ui/sections/AppInstall";
import FAQSection from "@/components/ui/sections/FAQsSection";
import StartingPriceSkelton from "@/components/ui/skeltons/StartingPriceSkelton";
import { esimAccordionsData } from "@/constants/AccordionData";
import {
  esimPageFeatureData,
  schemaMarkup,
} from "@/constants/UIData";
import { seoData } from "@/lib/seo/seoConfig";
import { Card } from "@workspace/ui/components/card";
import { Metadata } from "next";
import { Suspense } from "react";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.esim;
}

function Page() {
  const cardsData = [
    {
      title: "Why eSIM ?",
      paras: [
        "The future of connectivity is digital sim cards. These virtual sim cards offer unparalleled convenience by eliminating the need of physical SIM cards.Travelers can benefit from Global Yaalos which provide instant access to networks across many Countries. With online eSIM you can easily switch between carriers to find the best coverage and rates.",
        "These eSim services streamline your communication needs into one simple, seamless experience. Join the eSIM revolution and unlock the world of stress-free connectivity today!",
      ],
    },
    {
      title: "As eSIM providing company where do we stand?",
      paras: [
        "In a world where connectivity is no longer a luxury but a necessity, choosing the right eSIM provider can make all the difference in your international travel.We cover over 200+ countries worldwide And this is just the beginning.",
        "Each of our prepaid eSIMs is designed with the local infrastructure in mind, ensuring you get the best possible service wherever you land. Whether you need a regional eSIM for multi-country trips within specific parts of the world or a country-specific eSIM for a focused visit, we have got you covered.",
        "Our prepaid eSIM is designed for travelers in mind and those who value convenience, flexibility, and reliability.This eSIM company fulfills your connectivity needs so that you can focus on what truly matters: your journey. From instant activation to dedicated customer support, we are committed to providing you with a smooth digital experience.",
      ],
    },
  ];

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
      {/* script to add sceham org from api  */}
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaMarkup),
        }}
        type="application/ld+json"
      />
      {/* hero section */}
      <CountryRegionsHero
        heading={
          <>
            eSIMs for Easy
            <span className="mt-2 inline xl:block"> Travel Connectivity</span>
          </>
        }
        description="eSIM - Fast and Affordable mode of Connectivity"
      />
      {/* Local, Regional and Global pages links for data only and data voice packages */}
      <CountryRegionNavigation tabsLinks={dataOnlyLinks} />
      {/* countries packages section with starting price */}
      <section className="container mt-16">
        <h2 className="mb-16 text-center font-montserrat text-h2-base font-600 leading-normal md:text-h2-base xl:text-start  xl:text-h2-xl">
          Explore Our Range of Data eSIMs for 200+ Destinations
        </h2>
        <Suspense fallback={<StartingPriceSkelton />}>
          <GetCountriesWithStartingPrice />
        </Suspense>
      </section>
      {/* Page text  */}
      <section className="container mt-16 flex flex-col gap-10">
        {cardsData.map((item, index) => (
          <PageTextCard cardData={item} key={index} />
        ))}
      </section>
      {/* Advantages text  */}
      <section className="container mt-10">
        <Card className="flex flex-col gap-6 px-[2.62rem] py-[2.31rem] shadow-md">
          <h2 className="font-montserrat text-h2-base font-600 text-primary">
            Why should you choose our eSIM?
          </h2>

          <p className="text-body-base opacity-80 xl:text-body-md">
            Join the connectivity revolution - eSIM is the future and we are at
            the forefront. Here are some obvious reasons why you should choose
            our eSIM.
          </p>
        </Card>
        <div className="mt-16 grid gap-x-[4rem] gap-y-[4rem] md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {esimPageFeatureData.map((item, index) => (
            <AdvantagesCard key={index} cardData={item} index={index} />
          ))}
        </div>
      </section>
       <EmailReceive />
      <FAQSection title="Frequently asked questions">
        <Accordions accordions={esimAccordionsData} />
      </FAQSection>
     
       <AppInstall />
    </>
  );
}

export default Page;
