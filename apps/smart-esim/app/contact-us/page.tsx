import authHero from "@/assets/images/authHero1.svg";
import chat from "@/assets/svgs/supportHeart.svg";
import hero from "@/assets/images/contact-main.png";
import whatsapp from "@/assets/svgs/messageWrite.svg";
import ContactUsForm from "@/components/features/support/ContactUsForm";
import Accordions from "@/components/ui/accordion/Accordions";
import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import FAQSection from "@/components/ui/sections/FAQsSection";
import { accordionsData } from "@/constants/UIData";
import { seoData } from "@/lib/seo/seoConfig";
import { Card } from "@workspace/ui/components/card";
import { BriefcaseBusiness } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AppInstall from "@/components/ui/sections/AppInstall";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.contactUs;
}

function Page() {
  return (
    <>
      <CountryRegionsHero
        heading="Get in Touch With Us"
        description="At Smart eSIM, we believe that staying connected shouldn’t come with confusion or delays. Whether you have a question about your eSIM, need help getting started, or simply want to say hello — we’re here for you. Our team is friendly, fast, and always ready to help."
        enableSearchList={false}
      />
      <section className="container mt-16">
        <h2 className="md:text-[50px] text-2xl font-bold md:font-700 text-foreground md:leading-[81px]">Contact us Anytime</h2>
        <p>Need to speak to us directly? Here’s how you can reach us:</p>
        <div className=" grid gap-10 xl:grid-cols-2 mt-8">
          <Card className="bg-secondary-green/10 rounded-[0.9375rem] px-[2.75rem] py-[1.88rem] shadow-md transition-all hover:scale-105 hover:border hover:border-primary justify-center">
            <Link
              href={
                "https://api.whatsapp.com/send/?phone=14437462273&text&type=phone_number&app_absent=0"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col gap-[1.5rem] sm:flex-row sm:items-center"
            >
              <div className="relative h-[50px] w-[50px] shrink-0">
                <Image
                  src={whatsapp}
                  quality={75}
                  fill
                  sizes="auto"
                  alt="contact us on whatsapp"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-montserrat text-[1.5625rem] font-600 text-foreground-light">
                  +1 (443) 746 – 2273
                </p>
                <p className="text-[1.125rem] text-muted-foreground">
                  24/7 Online Support
                </p>
              </div>
            </Link>
          </Card>

          <Card className="bg-secondary-green/10 smitems-center flex flex-col gap-[1.5rem] rounded-[0.9375rem] px-[2.75rem] py-[1.88rem] shadow-md transition-all hover:scale-105 hover:border hover:border-primary md:flex-row justify-center items-center">
            <div className="relative h-[50px] w-[50px] shrink-0">
              <Image
                src={chat}
                quality={75}
                fill
                sizes="auto"
                alt="contact us on whatsapp"
                className="object-contain"
              />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-base font-600 text-muted-foreground">
                Live Chat
              </p>
              <p className="font-montserrat text-[1.5625rem] font-600 text-foreground-light">
                Start buying with Yaalo that can provide everything
              </p>
              <p className="text-[1.125rem] text-muted-foreground">
                24/7 Online Support
              </p>
            </div>
          </Card>
        </div>
      </section>


      <section className="container mt-16 ">
        <Card className= "bg-primary-lightest p-10 mx-auto w-1/2">
          <ContactUsForm />
          <p className="mt-4 text-[1.125rem] text-muted-foreground">
            We look forward to hearing from you and helping resolve any problems
            or questions you may have.
          </p>
        </Card>
      </section>
      <FAQSection title="Frequently asked questions">
        <Accordions accordions={accordionsData.contactUs} />
      </FAQSection>

      <AppInstall/>
    </>
  );
}

export default Page;
