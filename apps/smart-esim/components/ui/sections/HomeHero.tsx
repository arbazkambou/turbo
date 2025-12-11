import heroImg from "@/assets/images/hero-img.png";
import GetSearchPackagesList from "@/components/data-fetching/GetSearchPackagesList";
import TrustpilotWidget from "@/components/third-party/TrustpilotWidget";
import SmallSocialsButtons from "@/components/ui/buttons/SmallSocialsButtons";
import Image from "next/image";
import { Suspense } from "react";
import SearchPackagesListSkelton from "../skeltons/SearchPackagesListSkelton";

function HomeHero() {
  return (
    <section className="bg-secondary-green/10 ">
      <div className="pt-5 grid xl:grid-cols-2 container items-center">
        {/* LEFT CONTENT */}
        <div className="container">
          <div className="py-10">
            <div className="space-y-6 md:space-y-8 text-center xl:text-left">
              <div className="flex justify-center xl:justify-start">
                <TrustpilotWidget />
              </div>

              <div className="flex flex-col gap-6 items-center xl:items-start">
                <h1 className="text-foreground md:max-w-[590px] leading-tight md:leading-normal font-700 max-w-[370px] text-4xl  xl:text-6xl">
                  Smart Travel Starts With{" "}
                  <span className="text-primary">Smart</span> eSIM
                </h1>

                <p className="text-xl max-w-[316px] text-foreground md:max-w-[450px]">
                  The cheapest eSIMs Blazing{" "}
                  <span className="font-600">Speed 4G/5G</span> Global Reach
                </p>
              </div>

              {/* ⭐ Center search + buttons from md → xl */}
              <div className="relative top-2 flex flex-col items-center xl:items-start">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-center w-full max-w-[370px] md:max-w-[600px] mx-auto xl:mx-0">
                  <Suspense fallback={<SearchPackagesListSkelton />}>
                    <GetSearchPackagesList />
                  </Suspense>
                </div>

                <div className="mt-5 flex flex-col gap-3 items-center xl:items-start">
                  <p className="text-foreground">Download the App</p>
                  <SmallSocialsButtons />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative h-full flex items-center justify-center mb-20 xl:mt-0 xl:items-end xl:justify-center xl:mb-20">
          {/* Mobile/Tablet Image (Centered Below) */}
          <Image
            src={heroImg}
            alt="Hero"
            width={600}
            height={530}
            className="rounded-2xl hidden md:block xl:hidden mx-auto"
          />

          <Image
            src={heroImg}
            alt="Hero"
            width={513}
            height={534}
            className="xl:h-[534px] xl:w-[500px] ml-32 rounded-2xl hidden xl:block"
          />
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
