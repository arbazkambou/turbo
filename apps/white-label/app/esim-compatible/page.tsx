import otherMob from "@/assets/images/android.png";
import compatibleSvg from "@/assets/images/compatible-main.png";
import globe from "@/assets/images/globe.svg";
import googlePixelMob from "@/assets/images/google-pixel-mob.png";
import honorMob from "@/assets/images/honor-mob.png";
import huaweiMob from "@/assets/images/huawei-mob.png";
import ipadMob from "@/assets/images/ipad.png";
import iphoneMob from "@/assets/images/iphone.png";
import motorolaMob from "@/assets/images/motorola.png";
import oppoMob from "@/assets/images/oppo-mob.png";
import samsungMob from "@/assets/images/samsung-mob.png";
import sonyMob from "@/assets/images/sony-mob.png";
import stars from "@/assets/images/stars.svg";
import users from "@/assets/images/users.png";
import xiaomiMob from "@/assets/images/xiaomi-mob.png";
import fivestars from "@/assets/svgs/5Star.svg";
import greenstar from "@/assets/svgs/greenStar.svg";
import CompatibleTable from "@/components/tables/CompatibleTable";
import Accordions from "@/components/ui/accordion/Accordions";
import CheckCompatibilityModal from "@/components/ui/dialogs/CheckCompatibilityDialog";
import FAQSection from "@/components/ui/sections/FAQsSection";
import {
  googlePixel,
  honorPhones,
  huaweiPhones,
  iPhones,
  motorolaPhones,
  motorolaPhones2,
  oppoPhones,
  oppoPhones2,
  otherPhones,
  otherPhones2,
  samsungPhones,
  sonyPhones,
  xiaomiPhones,
  xiaomiPhones2,
} from "@/constants/compatible-phones";
import { seoData } from "@/lib/seo/seoConfig";
import { Input } from "@workspace/ui/components/input";
import { Search, Smartphone } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import { esimCompatible } from "@/constants/AccordionData";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"];
  return localizedSeo.esimCompatible;
}

async function page() {
  return (
    <>
      {/* <ShowPromotionalBanner /> */}

      <section className="xl:container-fluid bg-primary-lightest">
        <div className="grid gap-y-[2.5rem] px-[1rem] py-[3.5rem] xl:grid-cols-2 xl:rounded-[2.5rem] container">
          {/* Left Content */}
          <div className="flex flex-col justify-center gap-[1.5rem] xl:col-span-1">
            <p className="flex items-center justify-center gap-4 text-xs xl:justify-start">
              <span className="font-700">Excellent</span>
              <span>
                <span className="font-700">4.8</span> out of 5
              </span>
              <span className="flex items-center gap-1 font-700">
                <Image
                  src={greenstar}
                  alt="Trustpilot Rating"
                  height={14}
                  width={13}
                  sizes="auto"
                />
                Trustpilot
              </span>
            </p>

            <div className="flex items-center justify-center gap-4 xl:justify-start">
              <div className="relative h-[21.5px] w-[120px]">
                <Image src={fivestars} alt="5 stars rating" fill sizes="auto" />
              </div>
              <p className="text-body-sm font-700">500,000+ Downloads</p>
            </div>
            <h1 className="text-center font-montserrat text-h1-base font-600 tracking-wide leading-none md:text-h1-md xl:text-start xl:text-h1-xl">
              eSIM Compatible Phones
            </h1>
            <CheckCompatibilityModal>
              <div className="relative max-w-[478px] w-full">
                <Input
                  placeholder="Search compatible phones"
                  className="w-full rounded-[1.4375rem] bg-background text-muted-foreground shadow focus-within:shadow-xl"
                  readOnly
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 transform text-primary" />
              </div>
            </CheckCompatibilityModal>
          </div>

          {/* Right Image */}
          <div className="hidden xl:col-span-1 xl:flex xl:items-center xl:justify-end">
            <div className="relative h-[450px] w-[433px] -bottom-14">
              <Image
                src={compatibleSvg}
                alt="eSIM Compatible Phones"
                fill
                sizes="auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container mt-10 flex flex-col gap-4 text-base">
        <p>
          In 2025, More than half phones Worldwide are eSIM compatible, Ofcousre
          for the convenience of the users and fulfilling the demand of the
          technology enthusiasts. Graph of the eSIM compatible phones launching
          is forward and upward.
        </p>
        <p>
          {" "}
          As the usage of eSIM compatible phones increases, the question rises,
          which mobiles support eSIMs? And are eSIM compatible devices available
          in all regions worldwide? In this Article, we will leave you with no
          questions left to answer.
        </p>
      </section>

      {/* <CompatibleDevicesTabs supportedDevices={supportedDevices} /> */}

      {/* Buy Esim section for large screen */}

      <div className="hidden md:block">
        <div className="mx-auto my-16 grid w-5/6 gap-x-[3rem] gap-y-[1.5rem] rounded-[0.70494rem] border px-[1.59rem] py-[2rem] xl:grid-cols-3 xl:gap-y-[2rem]">
          {/* First Block */}
          <div className="col-span-3 flex flex-col items-center gap-3 xl:col-span-1 xl:items-start">
            <div className="flex items-center gap-2">
              <p className="text-[1.17488rem] font-600 text-foreground/80">
                4.9
              </p>
              <Image
                className="h-auto w-auto"
                width={100}
                height={100}
                alt="4.9 rating"
                src={stars}
              />
            </div>
            <p className="mt-3 w-max rounded-[0.3995rem] bg-primary/10 px-[0.65rem] py-[0.41rem] text-[0.93225rem] font-500 text-primary">
              Highly Rated
            </p>
            <p className="text-center text-body-base -tracking-[0.02656rem] text-foreground/80 xl:text-start">
              Based on 500,000+ customer reviews
            </p>
          </div>

          <div className="col-span-3 flex flex-col items-center gap-3 xl:col-span-1 xl:items-start">
            <div className="flex items-center gap-2">
              <Image
                className="h-auto w-auto"
                src={users}
                alt="Client reviews"
                height={100}
                width={100}
              />
            </div>
            <p className="w-max rounded-[0.3995rem] bg-primary/10 px-[0.65rem] py-[0.43rem] text-[0.93225rem] font-500 text-primary">
              Trusted worldwide
            </p>
            <p className="text-center text-body-base -tracking-[0.02656rem] text-foreground/80 xl:text-start">
              Over 1 million travelers across the globe have trusted us
            </p>
          </div>

          <div className="col-span-3 flex flex-col items-center gap-3 xl:col-span-1 xl:items-start">
            <div className="flex items-center gap-2">
              <Image
                className="h-auto w-auto"
                width={45}
                height={45}
                alt="travel friendly"
                src={globe}
              />
            </div>
            <p className="mt-3 w-max rounded-[0.3995rem] bg-primary/10 px-[0.65rem] py-[0.41rem] text-[0.93225rem] font-500 text-primary">
              Travel Friendly
            </p>
            <p className="text-center text-body-base -tracking-[0.02656rem] text-foreground/80 xl:text-start">
              No swaps, global connectivity ensured
            </p>
          </div>

          <div className="col-span-3 flex flex-col items-center justify-center gap-3 xl:flex-row xl:justify-between">
            <p className="text-center text-[0.9225rem] font-semibold text-foreground/80 xl:text-start xl:text-body-lg">
              With Yaalo, you can save 100% on roaming fees
            </p>
            <a href="/esim/" rel="nofollow" className="anchor-hover text-color">
              <button className="shrink-0 cursor-pointer hover:scale-105 transition rounded-pill bg-primary px-[1rem] py-[0.8rem] text-sm text-background">
                Buy eSIM
              </button>
            </a>
          </div>
        </div>
      </div>

      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="relative mb-6 hidden h-[300px] w-full shrink-0 md:block md:w-[40%]">
              <Image
                className=""
                src={iphoneMob}
                alt="iphone-mob"
                quality={75}
                fill
              />
            </div>

            <div className="w-full px-3 pb-3 md:w-[60%]">
              <h2 className="pb-3 font-sans text-h2-md font-medium">
                Iphones that support eSIM
              </h2>
              <p className="py-2">
                iPhone XR and above Iphones are eSIM embedded.The iPhone XR was
                the first to step into the eSIM world, followed by the XS and XS
                Max. Then the iPhone 11 series and SE 2 said hello to eSIM in
                2020.
              </p>
              <p>
                Now the iPhone 12, 13 and 14 series have taken it up a notch.
                For those who like to stay ahead, the iPhone 15 series is also
                in the game.
              </p>
              <div className="mb-10 mt-4 inline-block rounded-sm bg-primary/20 px-3">
                <p className="my-1 py-1 text-primary">
                  <strong>Note:</strong> Iphones from only Hong Kong and China
                  region are not eSIM Compatible.
                </p>
              </div>
              <p className="font-semibold">
                Here's The List Of All eSIM Compatible Iphones:
              </p>
            </div>
          </div>

          <div className="my-4 px-2">
            <ul className="grid grid-cols-2 gap-2 text-base sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:grid-cols-5">
              {iPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* iPads section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="relative mb-6 hidden h-[300px] w-full shrink-0 md:block md:w-[40%]">
              <Image
                className=""
                src={ipadMob}
                alt="iphone-mob"
                quality={75}
                fill
              />
            </div>
            <div className="w-full px-3 pb-5 md:w-[60%]">
              <h2 className="pb-3 font-sans text-h2-md font-medium">
                iPads with eSIM (Cellular Models)
              </h2>
              <p className="pb-8 pt-2">
                You might wonder, "Is my iPad model eSIM compatible?" Good news:
                many recent models are. From the iPad Pro to the iPad Air, and
                even the iPad mini, there's likely an eSIMready iPad that fits
                your hand and your lifestyle.
              </p>
              <p className="mt-0 font-semibold md:mt-[115px]">
                Here is the list of iPads with eSIM technology:
              </p>
            </div>
          </div>

          <div className="my-3 px-2">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-2 md:grid-cols-5 md:gap-4">
              <ul className="">
                <p className="mb-8 mt-2 font-semibold">iPad Pro 11inch</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 1st generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 2nd generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 3rd generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 4th generation{" "}
                </li>
              </ul>
              <ul className="">
                <p className="mb-8 font-semibold">iPad Air</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 3rd generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 4th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 5th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> iPad Air 6th generation{" "}
                </li>
              </ul>

              <ul className="">
                <p className="mb-8 font-semibold">iPad Mini</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 5th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 6th generation{" "}
                </li>
              </ul>

              <ul className="">
                <p className="mb-8 font-semibold">iPad Pro 12.9inch</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 3rd generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 4th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 5th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 6th generation{" "}
                </li>
              </ul>

              <ul className="">
                <p className="font-semibold">iPad</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 7th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 8th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 9th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 10th generation{" "}
                </li>
              </ul>
            </div>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* samsung section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="relative mb-6 hidden h-[300px] w-full shrink-0 md:block md:w-[40%]">
              <Image
                className=""
                src={samsungMob}
                alt="samsung-mob"
                quality={75}
                fill
              />
            </div>
            <div className="w-full px-3 pb-3 md:w-[60%]">
              <h2 className="pb-3 font-sans text-h2-md font-medium">
                Samsung phones that support eSIM
              </h2>
              <p className="py-2">
                Isn't it nice when things are built in and ready to go? That's
                the beauty of eSIM technology in these Samsung phones. With eSIM
                on Samsung phones, you're ready to connect to your network with
                just a few taps. Now the question pops up, which Samsung phone
                has esim technology?
              </p>
              <p className="mt-0 font-semibold md:mt-[141px]">
                So, Here is the Complete list of Samsung phones with esim
                technology
              </p>
            </div>
          </div>

          <div className="my-3 px-2">
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-4 lg:grid-cols-5">
              {samsungPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* google pixel section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="relative mb-6 hidden h-[300px] w-full shrink-0 md:block md:w-[40%]">
              <Image
                className=""
                src={googlePixelMob}
                alt="google-pixel-mob"
                quality={75}
                // width={300}
                // height={320}
                // sizes="auto"
                fill
              />
            </div>

            <div className="w-full px-3 pb-3 md:w-[60%]">
              <h2 className="pb-3 font-sans text-h2-md font-medium">
                Google Pixel phones
              </h2>
              <p className="py-2">
                If you've got a Google Pixel in your pocket, you might already
                be set for the eSIM revolution. Isn't it nice when things are
                just simple? Now, here's a question to address: Is my Google
                pixel phone esim compatible?
              </p>
              <div className="mb-8 mt-4 inline-block rounded-sm bg-primary/20 px-3">
                <p className="py-1 text-primary">
                  Pixel 3a from countries in South East Asia Doesn’t support
                  eSIM.
                </p>
              </div>
              <p className="mt-0 font-semibold md:mt-[60px]">
                Here it is addressed! By providing list of esim compatible
                Google Pixel phones
              </p>
            </div>
          </div>

          <div className="my-3 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {googlePixel.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Huawei phones section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="relative mb-6 hidden h-[300px] w-full shrink-0 md:block md:w-[40%]">
              <Image
                className=""
                src={huaweiMob}
                alt="huawei-mob"
                quality={75}
                // width={300}
                // height={320}
                // sizes="auto"
                fill
              />
            </div>

            <div className="w-full px-3 pb-3 md:w-[60%]">
              <h2 className="pb-3 font-sans text-h2-md font-medium">
                Huawei phones that support eSIM
              </h2>
              <p className="py-2">
                Does Huawei Phone support eSIM? Not all Huawei models supports
                eSIM, but some Huawei phones are eSIM-compatible. Check out the
                Huawei eSIM compatible phones list to see if your device
                supports eSIM.
              </p>
              <div className="mb-2 inline-block rounded-sm bg-primary/20 px-3 md:mt-[130px]">
                <p className="py-1 text-primary">
                  <a
                    className="underline hover:text-primary/50"
                    target="_blank"
                    href="https://consumer.huawei.com/en/community/details/Huawei-P40-and-P40-Pro%3A-eSIM-%E2%80%93-Virtual-SIM-Card/topicId_84159/"
                    rel="noopener noreferrer"
                  >
                    Huawei P40 Pro+
                  </a>{" "}
                  doesn’t support eSIM
                </p>
              </div>
            </div>
          </div>

          <div className="my-3 px-2">
            <ul className="grid grid-cols-1 gap-3 text-base sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3">
              {huaweiPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Oppo mob section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="relative mb-6 hidden h-[300px] w-full shrink-0 md:block md:w-[40%]">
              <Image
                className=""
                src={oppoMob}
                alt="oppo-mob"
                quality={75}
                // width={300}
                // height={320}
                // sizes="auto"
                fill
              />
            </div>

            <div className="w-full px-3 pb-3 md:w-[60%]">
              <h2 className="pb-3 font-sans text-h2-md font-medium">
                Oppo mobiles that support eSIM
              </h2>
              <p className="pb-14 pt-3">
                Does Oppo Phone support eSIM? Check out this Oppo eSIM
                Compatible Phone List to see which device keeps you connected
                effortlessly.{" "}
              </p>
              <div className="mt-6 px-2">
                <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3">
                  {oppoPhones.map((phone, index) => (
                    <li key={index} className="flex items-center gap-2 px-2">
                      <Smartphone />
                      <span>{phone}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="my-3 px-5 sm:w-[60%] sm:w-full">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-5">
              {oppoPhones2.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Sony Phone section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="relative mb-6 hidden h-[300px] w-full shrink-0 md:block md:w-[40%]">
              <Image
                className=""
                src={sonyMob}
                alt="sony-mob"
                quality={75}
                // width={300}
                // height={320}
                // sizes="auto"
                fill
              />
            </div>

            <div className="w-full px-3 pb-3 md:w-[60%]">
              <h2 className="pb-3 font-sans text-h2-md font-medium">
                Sony phones with eSIM
              </h2>
              <p className="pb-6 pt-2">
                Struggling to find a Sony phone with eSIM support? Not all
                models are eSIM competible. Check out the Sony eSIM compatible
                phones list to see if your device supports eSIM.
              </p>
              <div className="mt-6 px-2">
                <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3">
                  {sonyPhones.map((phone, index) => (
                    <li key={index} className="flex items-center gap-2 px-2">
                      <Smartphone />
                      <span>{phone}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Xiamoi phone section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="relative mb-6 hidden h-[300px] w-full shrink-0 md:block md:w-[40%]">
              <Image
                className=""
                src={xiaomiMob}
                alt="xiaomi-mob"
                quality={75}
                // width={300}
                // height={320}
                // sizes="auto"
                fill
              />
            </div>

            <div className="w-full px-3 pb-0 md:w-[60%] md:pb-3">
              <h2 className="pb-3 font-sans text-h2-md font-medium">
                Xiaomi phones with eSIM
              </h2>
              <p className="pb-6 pt-2">
                Explore the Xiaomi eSIM phone list to see which Xiaomi phones
                support eSIM and enjoy seamless digital connectivity without the
                need for a physical SIM.
              </p>
              <div className="mt-6 px-2">
                <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3">
                  {xiaomiPhones.map((phone, index) => (
                    <li key={index} className="flex items-center gap-2 px-2">
                      <Smartphone />
                      <span>{phone}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="my-3 px-5 sm:w-[60%] sm:w-full">
            <ul className="grid grid-cols-1 gap-2 text-base md:grid-cols-5 md:gap-1">
              {xiaomiPhones2.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Motorolla phones section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="relative mb-6 hidden h-[300px] w-full shrink-0 md:block md:w-[40%]">
              <Image
                className=""
                src={motorolaMob}
                alt="motorola"
                quality={75}
                // width={300}
                // height={320}
                // sizes="auto"
                fill
              />
            </div>

            <div className="w-full px-3 pb-0 md:w-[60%] md:pb-4">
              <h2 className="pb-3 font-sans text-h2-md font-medium">
                Motorola phones with eSIM
              </h2>
              <p className="pb-6 pt-2">
                Check the Motorola eSIM compatible phone list to see which
                Motorola phones support eSIM and stay connected wherever your
                journey takes you.
              </p>
              <div className="mt-6 px-2">
                <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3">
                  {motorolaPhones.map((phone, index) => (
                    <li key={index} className="flex items-center gap-2 px-2">
                      <Smartphone />
                      <span>{phone}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="my-3 px-5 sm:w-[60%] sm:w-full md:px-5">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-5">
              {motorolaPhones2.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Honor Phone section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="relative mb-6 hidden h-[300px] w-full shrink-0 md:block md:w-[40%]">
              <Image
                className=""
                src={honorMob}
                alt="honor-mob"
                quality={75}
                // width={300}
                // height={320}
                // sizes="auto"
                fill
              />
            </div>

            <div className="w-full px-3 pb-4 md:w-[60%]">
              <h2 className="pb-3 font-sans text-h2-md font-medium">
                Honor phones with eSIM
              </h2>
              <p className="pt-2">
                Looking for eSIM-compatible phones rather than expensive
                flagship models? Honor has launched some eSIM-compatible models
                that are affordable to everyone. Check out the list of Honoe
                eSIM-compatible phones list.
              </p>
              <div className="mt-6 p-0">
                <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3">
                  {honorPhones.map((phone, index) => (
                    <li key={index} className="flex items-center gap-2 px-2">
                      <Smartphone />
                      <span>{phone}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/*Other android section  */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="relative mb-6 hidden h-[300px] w-full shrink-0 md:block md:w-[40%]">
              <Image
                className=""
                src={otherMob}
                alt="android"
                quality={75}
                // width={300}
                // height={320}
                // sizes="auto"
                fill
              />
            </div>

            <div className="w-full px-3 pb-0 md:w-[60%] md:pb-4">
              <h2 className="pb-3 font-sans text-h2-md font-medium">
                Other Android mobiles that support eSIM
              </h2>
              <p className="pb-20 pt-3">
                Which other Android phones support eSIM? From Surface Pro
                tablets to Sharp Aquos, from Gemini PDA to Rakuten and Honor
                Magic, more devices offer Other Android eSIM-compatible phones
                for seamless connectivity.
              </p>
              <div className="mt-6 p-0">
                {/* <ul className="text-base grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"> */}
                <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3">
                  {otherPhones.map((phone, index) => (
                    <li key={index} className="flex items-center gap-2 px-2">
                      <Smartphone />
                      <span>{phone}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="my-3 px-3 sm:w-[60%] sm:w-full md:px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-5 md:gap-4">
              {otherPhones2.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Buy Esim section for small screen */}
      <div className="block md:hidden">
        <div className="mx-auto my-16 grid w-5/6 gap-x-[3rem] gap-y-[1.5rem] rounded-[0.70494rem] border px-[1.59rem] py-[2rem] xl:grid-cols-3 xl:gap-y-[2rem]">
          {/* First Block */}
          <div className="col-span-3 flex flex-col items-center gap-3 xl:col-span-1 xl:items-start">
            <div className="flex items-center gap-2">
              <p className="text-[1.17488rem] font-600 text-foreground/80">
                4.9
              </p>
              <Image
                className="h-auto w-auto"
                width={100}
                height={100}
                alt="4.9 rating"
                src={stars}
              />
            </div>
            <p className="mt-3 w-max rounded-[0.3995rem] bg-primary/10 px-[0.65rem] py-[0.41rem] text-[0.93225rem] font-500 text-primary">
              Highly Rated
            </p>
            <p className="text-center text-body-base -tracking-[0.02656rem] text-foreground/80 xl:text-start">
              Based on 500,000+ customer reviews
            </p>
          </div>

          {/* Second Block */}
          <div className="col-span-3 flex flex-col items-center gap-3 xl:col-span-1 xl:items-start">
            <div className="flex items-center gap-2">
              <Image
                className="h-auto w-auto"
                src={users}
                alt="Client reviews"
                height={100}
                width={100}
              />
            </div>
            <p className="w-max rounded-[0.3995rem] bg-primary/10 px-[0.65rem] py-[0.43rem] text-[0.93225rem] font-500 text-primary">
              Trusted worldwide
            </p>
            <p className="text-center text-body-base -tracking-[0.02656rem] text-foreground/80 xl:text-start">
              Over 1 million travelers across the globe have trusted us
            </p>
          </div>

          {/* Third Block */}
          <div className="col-span-3 flex flex-col items-center gap-3 xl:col-span-1 xl:items-start">
            <div className="flex items-center gap-2">
              <Image
                className="h-auto w-auto"
                width={45}
                height={45}
                alt="travel friendly"
                src={globe}
              />
            </div>
            <p className="mt-3 w-max rounded-[0.3995rem] bg-primary/10 px-[0.65rem] py-[0.41rem] text-[0.93225rem] font-500 text-primary">
              Travel Friendly
            </p>
            <p className="text-center text-body-base -tracking-[0.02656rem] text-foreground/80 xl:text-start">
              No swaps, global connectivity ensured
            </p>
          </div>

          {/* Bottom Call-to-Action */}
          <div className="col-span-3 flex flex-col items-center justify-center gap-3 xl:flex-row xl:justify-between">
            <p className="text-center text-[0.9225rem] font-semibold text-foreground/80 xl:text-start xl:text-body-lg">
              With Yaalo, you can save 100% on roaming fees
            </p>
            <a href="/esim/" rel="nofollow" className="anchor-hover text-color">
              <button className="shrink-0  rounded-pill bg-primary px-[1rem] py-[0.8rem] text-sm text-background">
                Buy eSIM
              </button>
            </a>
          </div>
        </div>
      </div>

      {/* Supported by Smartphones */}
      <section className="my-16 text-base">
        <div className="container">
          <h2 className="pb-3 text-h2-base font-semibold text-foreground/80">
            Number of eSIMs Supported by Smartphones and Wearables
          </h2>
          <p className="py-2">
            The number of eSIMs supported by smartphones varies depending on the
            manufacturer and the specific model of the device. Most modern
            smartphones, particularly flagship models from major brands like
            Apple, Samsung, and Google, typically support at least one eSIM.
            However, some models, especially newer ones, may support more eSIMs.
            Which enables users to have separate cellular plans or numbers on
            the same device.
          </p>
          <p>
            The exact number of eSIMs supported can usually be found in the
            device's specifications. But for your convenience, We have listed
            theNumber of eSIMs supported by each device.
          </p>

          <CompatibleTable />
        </div>
      </section>

      {/* setup steps of esim */}

      <section className="my-16 text-base">
        <div className="container">
          <h2 className="py-3 font-montserrat text-h2-base font-600 md:text-h2-md xl:text-start xl:text-h2-xl">
            Set up steps of eSIMs
          </h2>
          <p className="pb-8">
            Setting up an eSIM on your iPhone is a step towards a more
            integrated tech experience. Here's a friendly guide to get you
            started.
          </p>
          <div className="container bg-primary/10 text-center">
            <p className="border-b border-grey py-2 text-primary">
              Check Compatibility
            </p>
            <p className="border-b border-grey py-2 text-primary">
              Contact your carrier to get a QR code.
            </p>
            <p className="border-b border-grey py-2 text-primary">
              Scan the QR code.
            </p>
            <p className="border-b border-grey py-2 text-primary">
              When the Cellular Plan Detected notification appears, tap it
            </p>
            <p className="border-b border-grey py-2 text-primary">
              Tap Continue, at the bottom of the screen.
            </p>
            <p className="border-b border-grey py-2 text-primary">
              Tap Add Cellular Plan. If you're asked to enter a confirmation
              code to activate the eSIM, enter the number that your carrier
              provided
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}

      <FAQSection title="Frequently asked questions">
        <Accordions accordions={esimCompatible} />
      </FAQSection>
    </>
  );
}

export default page;
