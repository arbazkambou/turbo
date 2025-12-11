import aboutImg from "@/assets/images/about-main.png";
import aeroplane from "@/assets/images/aeroplane.png";
import aeroplaneMob from "@/assets/images/aeroplaneMob.png";
import alexandar from "@/assets/images/alexandar.png";
import americaMen from "@/assets/images/americaMen.png";
import authImage from "@/assets/images/authHero1.svg";
import dubai from "@/assets/images/dubai.png";
import {
  default as worldLocations,
  default as worldLocationsMob,
} from "@/assets/images/worldLocations.png";
import android from "@/assets/svgs/android.svg";
import globe from "@/assets/svgs/globe.svg";
import ios from "@/assets/svgs/ios.svg";
import AdvantagesCard from "@/components/ui/cards/AdvantagesCard";
import PageTextCard from "@/components/ui/cards/PageTextCard";
import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import { aboutUsFeatures } from "@/constants/UIData";
import { seoData } from "@/lib/seo/seoConfig";
import { Metadata } from "next";
import Image from "next/image";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"];
  return localizedSeo.aboutUs;
}

function Page() {
  const images = [
    {
      imgSrc: americaMen,
      text: "New York",
    },
    {
      imgSrc: alexandar,
      text: "Brazil",
    },
    {
      imgSrc: dubai,
      text: "Dubai",
    },
  ];

  const eSimLaunchedCards = [
    {
      imgSrc: android,
      date: "2020.08",
      text: "Yaalo App was launched for Android Devices",
    },
    {
      imgSrc: ios,
      date: "2021.05",
      text: "Yaalo App was launched for iOS Devices",
    },
    {
      imgSrc: globe,
      date: "2021.04",
      text: "Purchase for Yaalo is available on our website",
    },
  ];

  const pageTextCardData = {
    paras: [
      "As eSIM adoption continues to expand, yaalo has embraced this technology and taken it to the next level. The Yaalo is seamlessly integrated into our Yaalo S2, a global mobile WiFi router that ensures stable connections, providing you with internet access wherever you are. Our Yaalo also supports our Yaalo T1, a global tracker featuring multi-border positioning capabilities, all powered by our e-SIM global data network. And now, the Yaalo is prepared to serve end users, making connections more convenient and opening up new possibilities for IoT and consumer devices.",
    ],
  };

  return (
    <>
      <CountryRegionsHero
        heading="About Our Company"
        description="eSIM - Fast and Affordable mode of Connectivity"
        imageSrc={aboutImg}
      />

      {/* country images section  */}
      <section className="container mt-16">
        <div className="flex flex-col gap-[1rem]">
          <h2 className="font-montserrat text-h2-base font-600 md:text-h2-md xl:text-h2-xl">
            The Yaalo Narrative
          </h2>
          <p className="text-body-sm text-muted-foreground md:text-body-md">
            We are dedicated to creating a future where companies can
            efficiently,
            <span className="inline xl:block">
              securely, and openly oversee their telecommunications services.
            </span>
          </p>

          <div className="relative h-[387px] w-full transition-all hover:scale-105 hover:opacity-90 md:hidden">
            <Image
              src={aeroplaneMob}
              fill
              sizes="auto"
              alt="Yaalo Narrative"
              quality={70}
              className="rounded-[2.5rem]"
              placeholder="blur"
            />
          </div>

          <div className="relative hidden h-[387px] w-full transition-all hover:opacity-90 md:block">
            <Image
              src={aeroplane}
              fill
              sizes="auto"
              className="rounded-[2.5rem]"
              alt="Yaalo Narrative"
              quality={70}
            />
          </div>
          <div className="mt-4 grid gap-[2rem] xl:grid-cols-3">
            {images.map((item, index) => (
              <div
                className="group relative h-[311px] w-full transition-all hover:scale-105 hover:opacity-90"
                key={index}
              >
                <Image
                  src={item.imgSrc}
                  fill
                  sizes="auto"
                  alt={`${item.text} image`}
                  className="rounded-[2.5rem]"
                  placeholder="blur"
                  quality={70}
                />
                <p className="absolute left-[1.9rem] top-[1rem] z-40 text-body-lg font-700 text-background">
                  {item.text}
                </p>
                <div className="absolute inset-0 rounded-[2.5rem] bg-image-overlay-light"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* eSIM Was Launched For Ease section  */}
      <section className="container mt-16">
        <div className="flex flex-col gap-[2rem]">
          <h2 className="font-montserrat text-h2-base font-600 md:text-h2-md xl:text-h2-xl">
            eSIM Was Launched For Ease
          </h2>
          <p className="text-body-sm text-muted-foreground md:text-body-md">
            We are dedicated to creating a future where companies can
            efficiently,
            <span className="inline xl:block">
              securely, and openly oversee their telecommunications services.
            </span>
          </p>
          <div className="grid gap-[2rem] xl:grid-cols-2">
            <div className="relative h-[503px] w-full xl:block xl:w-[90%]">
              <div className="absolute inset-0 z-10 rounded-[1rem] "></div>
              <Image
                src={authImage}
                fill
                sizes="auto"
                quality={70}
                alt="Yaalo"
                className="rounded-[1rem]"
              />
            </div>
            <div className="grid gap-x-[2rem] gap-y-[3rem] xl:grid-cols-2 xl:place-items-center">
              {eSimLaunchedCards.map((item, index) => (
                <div className="flex flex-col items-start gap-2" key={index}>
                  <div className="flex shrink-0 items-center gap-2">
                    <Image
                      src={item.imgSrc}
                      alt={`${item.text}`}
                      height={40}
                      width={40}
                      sizes="auto"
                    />
                    <h3 className="text-xl font-600 text-muted-foreground">
                      {item.date}
                    </h3>
                  </div>
                  <p className="text-lg text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          <PageTextCard
            cardData={pageTextCardData}
            className="text-muted-foreground"
          />
        </div>
      </section>

      {/* Our distinctive feature lies in section */}

      <section className="container mt-16 flex flex-col gap-[1rem]">
        <h2 className="font-montserrat text-h2-base font-600 md:text-h2-md xl:text-h2-xl">
          Our distinctive feature lies in...
        </h2>
        <p className="text-body-sm text-muted-foreground md:text-body-md">
          We are dedicated to creating a future where companies can efficiently,
          <span className="inline xl:block">
            securely, and openly oversee their telecommunications services.
          </span>
        </p>
        <div className="mt-10 grid gap-x-[4rem] gap-y-[4rem] md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {aboutUsFeatures.map((item, index) => (
            <AdvantagesCard key={index} cardData={item} />
          ))}
        </div>
      </section>

      {/* world locations image section  */}
      <section className="container relative mt-16 hidden h-[484px] xl:block">
        <Image
          src={worldLocations}
          fill
          alt="world locations"
          sizes="auto"
          placeholder="blur"
          className="rounded-[2rem]"
          quality={70}
        />
      </section>
      <section className="relative mt-16 h-[886px] sm:container xl:hidden">
        <div className="rounded-none sm:rounded-[2rem] overflow-hidden w-full h-full relative">
          <Image
            src={worldLocationsMob}
            fill
            alt="world locations"
            sizes="auto"
            placeholder="blur"
            className="object-cover"
            quality={70}
          />
        </div>
      </section>

      {/* <section className="relative mt-16 h-[886px] sm:container xl:hidden">
        <Image
          src={worldLocationsMob}
          fill
          alt="world locations"
          sizes="auto"
          placeholder="blur"
          className="lg:rounded-[2rem] rounded-none"
          quality={70}
        />
      </section> */}
    </>
  );
}

export default Page;
