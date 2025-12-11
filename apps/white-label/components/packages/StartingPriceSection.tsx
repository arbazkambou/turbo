import PrimaryButton from "@/components/ui/buttons/PrimaryButton";
import { Suspense } from "react";
import GetCountriesWithStartingPrice from "../data-fetching/GetCountriesWithStartingPrice";
import StartingPriceSkelton from "../ui/skeltons/StartingPriceSkelton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import { ArrowUpRight, Earth, Map, MapPinned } from "lucide-react";
import Image from "next/image";
import countryFlags from "@/assets/svgs/countryFlags.svg";
import earth from "@/assets/images/globalEarth.png";
import RegionsWithDataOnly from "../features/packages/RegionsWithDataOnly";
import { Skeleton } from "@workspace/ui/components/skeleton";
import Link from "next/link";

function StartingPriceSection() {
  return (
    <section className="container mt-16 bg-background">
      <Tabs defaultValue="local">
        <div className="flex flex-col gap-[2.38rem]">
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 className="text-center font-montserrat text-h2-base font-600 md:text-start md:text-h2-md xl:text-h2-xl">
                Which Country is Calling you?
              </h2>
              {/* <PrimaryButton href="/esim/" variant="link">
                View All Destinations
              </PrimaryButton> */}
            </div>
            <p className="text-center text-body-sm text-muted-foreground md:text-start md:text-body-md">
              Find the Perfect Data Plan with Yaalo
            </p>
          </div>



          {/* Links and buttons */}
          <div className="flex flex-col gap-[2.38rem] md:flex-row md:justify-between md:gap-[1.8rem] ">
            <TabsList className="flex items-center justify-start gap-0.5 !bg-muted px-1.5 py-1.5 text-muted-foreground xl:gap-4 overflow-x-auto flex-nowrap rounded-[1.1875rem]!">
              <TabsTrigger
                value="local"
                className="flex items-center gap-2 font-500 transition-all data-[state=active]:bg-primary-foreground data-[state=active]:font-600 data-[state=active]:text-primary data-[state=active]:shadow xl:w-[130px]"
              >
                <MapPinned size={20} />
                Local
              </TabsTrigger>
              <TabsTrigger
                value="regional"
                className="flex items-center gap-2 font-500 transition-all data-[state=active]:bg-primary-foreground data-[state=active]:font-600 data-[state=active]:text-primary data-[state=active]:shadow xl:w-[130px]"
              >
                <Map size={20} />
                Regional
              </TabsTrigger>
              <TabsTrigger
                value="global"
                className="flex items-center gap-2 font-500 transition-all data-[state=active]:bg-primary-foreground data-[state=active]:font-600 data-[state=active]:text-primary data-[state=active]:shadow xl:w-[130px] focus:outline-none focus-visible:outline-none"
              >
                <Earth size={20} />
                Global
              </TabsTrigger>
            </TabsList>

            <div className="hidden items-center md:flex">
              <PrimaryButton href="/esim/" variant="link">
                View All Destinations
              </PrimaryButton>            </div>
          </div>

          {/* Data Only Packages  */}
          <TabsContent value="local">
            <Suspense
              fallback={<StartingPriceSkelton />}>
              <GetCountriesWithStartingPrice />
            </Suspense>
          </TabsContent>

          <TabsContent value="regional">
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
          </TabsContent>

          <TabsContent value="global">
            <Link
              href={"/global"}
              className="group relative flex max-w-[629px] flex-col gap-2 rounded-[19.5px] bg-muted px-[22px] py-[18px] transition-all hover:cursor-pointer hover:text-primary hover:shadow-xl xl:gap-10 xl:px-[22.5px] xl:py-[19.5px] xl:hover:scale-105"
            >
              <div className="flex flex-col xl:gap-2">
                <div className="flex items-center gap-2">
                  <p className="font-sans text-[18px] font-500 text-foreground transition-all group-hover:text-primary xl:text-[24px]">
                    Global Packages
                  </p>
                  <ArrowUpRight className="size-5 transition-all group-hover:rotate-45 xl:size-6" />
                </div>
                <p className="text-[14px] text-foreground-light xl:text-[18px]">
                  149 Countries Supported
                </p>
              </div>

              <div className="relative -ms-2 h-[30px] max-w-[197px] xl:h-[40px] xl:max-w-[256px]">
                <Image
                  src={countryFlags}
                  fill
                  alt="global data only countries"
                />
              </div>

              <div className="absolute right-0 top-0 h-[127px] w-[93px] xl:h-[180px] xl:w-[123px]">
                <Image
                  src={earth}
                  alt="global countries"
                  fill
                  className="rounded-br-xl rounded-tr-xl object-cover"
                />
              </div>
            </Link>
          </TabsContent>

          {/* <Suspense fallback={<StartingPriceSkelton />}>
          <GetCountriesWithStartingPrice />
        </Suspense> */}

          <div className="flex w-full items-center justify-center md:hidden">
            <PrimaryButton href="/esim/" variant="link">
              View All Destinations
            </PrimaryButton>
          </div>
        </div>
      </Tabs>
    </section>
  );
}

export default StartingPriceSection;
