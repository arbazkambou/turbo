import heroImg from "@/assets/images/hero-img.png";
import GetSearchPackagesList from "@/components/data-fetching/GetSearchPackagesList";
import TrustpilotWidget from "@/components/third-party/TrustpilotWidget";
import SmallSocialsButtons from "@/components/ui/buttons/SmallSocialsButtons";
import Image from "next/image";
import { Suspense } from "react";
import SearchPackagesListSkelton from "../skeltons/SearchPackagesListSkelton";

function HomeHero() {
  return (
    <section className="bg-[#3a393a]  pt-5 grid xl:grid-cols-2 items-center">
      {/* <div className="container grid xl:grid-cols-2 items-center"> */}
      <div className="container">
        <div className="container py-10 pl-0 xl:pl-56">
          <div className="space-y-6 md:space-y-8">
            <div className="flex items-center justify-center md:-ms-3 md:justify-start">
              <TrustpilotWidget />
            </div>

            <div className="flex flex-col gap-6">
              <h1 className="text-center text-primary-foreground font-montserrat text-4xl md:text-start xl:text-6xl">
                <span className="font-700 text-primary">Yaalo</span> We{" "}
                <span className="font-700">Connect</span> <br />
                You <span className="font-700">Globally</span>{" "}
              </h1>
              <p className="text-sm opacity-80 xl:text-xl text-primary-foreground">
                Travel Smart with Affordable eSIM Data Plans and High Speed
                Internet. Our eSIMs Offer Coverage in Nearly Every Corner of the
                World!
              </p>
            </div>

            <div className="relative top-2">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center md:w-120">
                <Suspense fallback={<SearchPackagesListSkelton />}>
                  <GetSearchPackagesList />
                </Suspense>
              </div>
              <div className="mt-5 flex flex-col gap-3 items-center md:items-start">
                <p className="text-primary-foreground">Download the App</p>
                <SmallSocialsButtons />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative h-full flex items-end justify-end ">
        <Image
          src={heroImg}
          alt="Hero"
          width={600}
          height={600}
          className="object-contain hidden xl:block"
        />
      </div>
    </section>
  );
}

export default HomeHero;
