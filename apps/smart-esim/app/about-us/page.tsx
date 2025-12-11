import aboutImg from "@/assets/images/whoweare.png";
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
import Accordions from "@/components/ui/accordion/Accordions";
import AdvantagesCard from "@/components/ui/cards/AdvantagesCard";
import PageTextCard from "@/components/ui/cards/PageTextCard";
import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import AppInstall from "@/components/ui/sections/AppInstall";
import FAQSection from "@/components/ui/sections/FAQsSection";
import WhyEsim from "@/components/ui/sections/WhyEsim";
import { aboutUsFeatures, accordionsData } from "@/constants/UIData";
import { seoData } from "@/lib/seo/seoConfig";
import { Metadata } from "next";
import Image from "next/image";
import { Card } from "@workspace/ui/components/card";
import mission from "@/assets/svgs/ourMission.svg";
import support from "@/assets/svgs/ourSupport.svg";
import join from "@/assets/images/joinUs.png";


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
        enableSearchList={false}
      />
      <section className="container mt-15">
        <h2 className="md:text-[50px] text-2xl font-bold md:font-700 text-foreground">Who We Are</h2>
        <div className="w-full grid lg:grid-cols-[60%_40%] gap-12 items-center">
          <div className="space-y-6">
            <p>
              Welcome to a world built on providing simple, stunning changes to our infrastructure. You get the best
              possible modern internet experience.
            </p>
            <p>
              With Smart eSIM, no matter where your journey leads, be confident that you have a reliable travel companion, enhancing your travel experiences to be more seamless and delightful than ever before!
            </p>
            <p>
              Travel Smart with Affordable eSIM Data Plans and High Speed Internet. Our eSIMs Offer Coverage in Nearly Every Corner of the World!
            </p>
            <p>We’re here to make your travel journey as smooth as possible. At Smart eSIM, our team comprises of individuals of diverse cultural background, coming from all of the world.</p>
            <p>We’re all passionate about travel and want you to enjoy seamless internet connection on every adventure abroad and forget about expensive roaming bills upon your return.</p>

          </div>

          {/* Image */}
          <div className="flex justify-center">
            <Image src={aboutImg} alt="Who We Are" />
          </div>
        </div>
      </section>

      <section className="container mt-15">
        <div className=" grid gap-10 xl:grid-cols-2 mt-8">
          <Card className="bg-secondary-green/10 rounded-[0.9375rem] px-[2.75rem] py-[1.88rem] shadow-md transition-all hover:scale-105 hover:border hover:border-primary ">
            <div className="flex items-center gap-2">
              <div className="relative h-[50px] w-[50px] shrink-0">
                <Image
                  src={mission}
                  quality={75}
                  fill
                  sizes="auto"
                  alt="Our Mission"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-montserrat text-[1.5625rem] font-600 text-foreground-light">
                  Our Mission
                </p>
              </div>
            </div>
            <p className="leading-8">Our mission is to simplify global connectivity by providing fast, secure, and cost-effective eSIM services. We believe that everyone should have access to seamless mobile networks without borders, lengthy contracts, or high roaming charges.</p>

          </Card>

          <Card className="bg-secondary-green/10  rounded-[0.9375rem] px-[2.75rem] py-[1.88rem] shadow-md transition-all hover:scale-105 hover:border hover:border-primary ">
            <div className="flex items-center gap-2">
              <div className="relative h-[50px] w-[50px] shrink-0">
                <Image
                  src={support}
                  quality={75}
                  fill
                  sizes="auto"
                  alt="contact us on whatsapp"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-montserrat text-[1.5625rem] font-600 text-foreground-light">
                  Our Support              </p>

              </div>
            </div>
            <p className="leading-8">Smart esim was founded with a vision to remove connectivity barriers and empower people with seamless digital experiences. As the world moves towards smart technology, we are committed to innovation and enhancing mobile connectivity for businesses and individuals alike.</p>
          </Card>
        </div>
      </section>

      <section className="container mt-15">
        <div className="relative rounded-xl overflow-hidden 
  h-auto md:h-96 
  py-10 md:py-0 
  mb-16 flex items-center justify-center"
        >
          <Image
            src={join}
            alt="Join Us"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />

          <div
            className="relative z-10 text-center space-y-4
    bg-white/40 backdrop-blur-sm border border-white/40 rounded-xl p-6
    w-11/12 max-w-lg md:max-w-2xl lg:max-w-3xl mx-auto
    my-6 md:my-0"
          >
            <h2 className="font-bold text-balance ">
              Join Us in the Future of Connectivity
            </h2>

            <p className="text-lg opacity-90 ">
              We are excited to be a part of your journey! Whether you’re a frequent traveler,
              a business looking for IoT solutions, or someone seeking a better mobile experience,
              esim is here to provide the best eSIM solutions tailored to your needs.
            </p>

            <p className="text-white font-semibold text-body-md">Join Us</p>
          </div>
        </div>


      </section>

      <WhyEsim />
      <FAQSection title="Frequently asked questions">
        <Accordions accordions={accordionsData.homePage} />
      </FAQSection>
      <AppInstall />
    </>
  );
}

export default Page;
