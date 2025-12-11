import checkoutHero from "@/assets/images/aeroplane.png";
import CheckoutDetail from "@/components/purchase/CheckoutDetail";
import CheckoutProgressSteps from "@/components/purchase/CheckoutProgressSteps";
import UserBalance from "@/components/purchase/UserBalance";
import { seoData } from "@/lib/seo/seoConfig";
import { Metadata } from "next";
import Image from "next/image";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.cart;
}

async function Page() {
  return (
    <section className="container">
      <div className="mx-auto mt-16">
        <CheckoutProgressSteps />
      </div>

      <div className={`mt-16 grid gap-5 xl:grid-cols-[35%_65%] }`}>
        <div className={`grid grid-rows-[auto_1fr] gap-y-5`}>
          <div className="w-full">
            <UserBalance />
          </div>

          <div className="relative  hidden max-h-[460px] w-full xl:block">
            <Image
              src={checkoutHero}
              alt="checkout image"
              fill
              sizes="auto"
              className="rounded-md"
            />
          </div>
        </div>

        <CheckoutDetail />
      </div>
    </section>
  );
}

export default Page;
