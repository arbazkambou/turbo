import otherMob from "@/assets/images/android.png";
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
import CompatibleTable from "@/components/tables/CompatibleTable";
import Accordions from "@/components/ui/accordion/Accordions";
import CheckCompatibilityModal from "@/components/ui/dialogs/CheckCompatibilityDialog";
import AppInstall from "@/components/ui/sections/AppInstall";
import FAQSection from "@/components/ui/sections/FAQsSection";
import { accordionsData } from "@/constants/UIData";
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

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"];
  return localizedSeo.esimCompatible;
}

async function page() {
  return (
    <>
      {/* <ShowPromotionalBanner /> */}

      <section className="xl:container-fluid bg-primary-lightest">
        <div className=" gap-y-[2.5rem] px-[1rem] py-[3.5rem] container">
          {/* Left Content */}
          <div className="flex my-8 flex-col justify-center items-center gap-[1.5rem] xl:col-span-1">
            <h1 className="text-center font-montserrat text-h1-base font-600 tracking-wide leading-none md:text-h1-md xl:text-start xl:text-h1-xl">
              eSIM Compatible Phones
            </h1>
            <p className="text-sm text-center">
              eSIM compatible devices are smartphones, tablets, smartwatches,
              and other gadgets that support embedded SIM (eSIM) technology.
              Unlike traditional SIM cards, eSIMs are built into the device and
              can be activated digitally without needing a physical card. This
              allows for easier switching between carriers, better security, and
              support for multiple profiles on one device. Popular
              eSIM-compatible devices include newer models from Apple, Samsung,
              Google, and some laptops and wearables.
            </p>
            <CheckCompatibilityModal>
              <div className="relative max-w-3xl w-full">
                <Input
                  placeholder="Search compatible phones"
                  className="w-full rounded-[1.4375rem] bg-background text-muted-foreground shadow focus-within:shadow-xl"
                  readOnly
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 transform text-primary" />
              </div>
            </CheckCompatibilityModal>
          </div>
        </div>
      </section>

      <section className="my-16 text-base">
        <div className="container">
          {/* <div className="flex flex-col items-start gap-6 md:flex-row">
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
                Here's the list of eSIM Compatible Iphones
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
          </div> */}
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              Here's the list of eSIM Compatible Iphones
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              iPhone XR and above Iphones are eSIM embedded.The iPhone XR was
              the first to step into the eSIM world, followed by the XS and XS
              Max. Then the iPhone 11 series and SE 2 said hello to eSIM in
              2020.
            </p>
            <Image src={iphoneMob} alt="iphone" />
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
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              iPads with eSIM (Cellular Models)
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              You might wonder, "Is my iPad model eSIM compatible?" Good news:
              many recent models are. From the iPad Pro to the iPad Air, and
              even the iPad mini, there's likely an eSIMready iPad that fits
              your hand and your lifestyle.
            </p>
            <Image src={ipadMob} alt="ipad" />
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
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              Samsung phones that support eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Isn't it nice when things are built in and ready to go? That's the
              beauty of eSIM technology in these Samsung phones. With eSIM on
              Samsung phones, you're ready to connect to your network with just
              a few taps. Now the question pops up, which Samsung phone has esim
              technology?
            </p>
            <p className="font-semibold text-center text-sm md:text-lg">
              So, Here is the Complete list of Samsung phones with esim
              technology
            </p>
            <Image src={samsungMob} alt="samsung" />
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
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl font-semibold md:font-bold md:text-4xl">
              Google Pixel phones
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              If you've got a Google Pixel in your pocket, you might already be
              set for the eSIM revolution. Isn't it nice when things are just
              simple? Now, here's a question to address: Is my Google pixel
              phone esim compatible?
            </p>
            <div className="inline-block rounded-sm bg-primary/20 px-3">
              <p className="text-primary">
                Pixel 3a from countries in South East Asia Doesn’t support eSIM.
              </p>
            </div>
            <Image src={googlePixelMob} alt="google-pixel" />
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
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl font-semibold md:font-bold md:text-4xl">
              Huawei phones that support eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Does Huawei Phone support eSIM? Not all Huawei models supports
              eSIM, but some Huawei phones are eSIM-compatible. Check out the
              Huawei eSIM compatible phones list to see if your device supports
              eSIM.
            </p>
            <div className=" rounded-sm bg-primary/20 px-3 ">
              <p className="text-primary">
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

            <Image src={huaweiMob} alt="huwaei" />
          </div>

          <div className="my-3 px-2">
            <ul className="grid grid-cols-1 gap-3 text-base sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4">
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
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              Oppo mobiles that support eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Does Oppo Phone support eSIM? Check out this Oppo eSIM Compatible
              Phone List to see which device keeps you connected
              effortlessly.{" "}
            </p>
            <Image src={oppoMob} alt="oppo" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {oppoPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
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
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              Sony phones with eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Struggling to find a Sony phone with eSIM support? Not all models
              are eSIM competible. Check out the Sony eSIM compatible phones
              list to see if your device supports eSIM.
            </p>
            <Image src={sonyMob} alt="sony" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {sonyPhones.map((phone, index) => (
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

      {/* Xiamoi phone section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              Xiaomi phones with eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Explore the Xiaomi eSIM phone list to see which Xiaomi phones
              support eSIM and enjoy seamless digital connectivity without the
              need for a physical SIM.
            </p>
            <Image src={xiaomiMob} alt="xiaomi" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {xiaomiPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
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
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              Motorola phones with eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Check the Motorola eSIM compatible phone list to see which
              Motorola phones support eSIM and stay connected wherever your
              journey takes you.
            </p>
            <Image src={motorolaMob} alt="motorola" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {motorolaPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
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
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              Honor phones with eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Looking for eSIM-compatible phones rather than expensive flagship
              models? Honor has launched some eSIM-compatible models that are
              affordable to everyone. Check out the list of Honoe
              eSIM-compatible phones list.
            </p>
            <Image src={honorMob} alt="honor" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {honorPhones.map((phone, index) => (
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

      {/*Other android section  */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              Other Android mobiles that support eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Which other Android phones support eSIM? From Surface Pro tablets
              to Sharp Aquos, from Gemini PDA to Rakuten and Honor Magic, more
              devices offer Other Android eSIM-compatible phones for seamless
              connectivity.
            </p>
            <Image src={otherMob} alt="other-mobiles" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {otherPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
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

      <FAQSection title="Frequently asked questions">
        <Accordions accordions={accordionsData.esimCompatible} />
      </FAQSection>
      <AppInstall />
    </>
  );
}

export default page;
