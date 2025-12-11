"use client";

import checkoutHero from "@/assets/images/aeroplane.png";
import CheckoutDetail from "@/components/purchase/CheckoutDetail";
import CheckoutProgressSteps from "@/components/purchase/CheckoutProgressSteps";
import UserBalance from "@/components/purchase/UserBalance";
import FooterLink from "@/components/ui/links/FooterLink";
import { useCartActions } from "@workspace/core/hooks/cart/useCartActions";
import { Card } from "@workspace/ui/components/card";
import Image from "next/image";

function CheckoutPage() {
  const { isCartDetailLoading, totalCartQuantity } = useCartActions();

  if (!isCartDetailLoading && totalCartQuantity === 0)
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <Card className="ms-6 mt-4 flex flex-col gap-2 rounded-pill p-5 px-10">
          <h2 className="text-lg font-semibold">Your cart is empty</h2>
          <p className="mt-2 text-sm">
            You haven't added any eSIM packages yet. Start exploring our plans
            to get connected!
          </p>

          <FooterLink
            href={"/esim"}
            className="text-primary underline underline-offset-4"
          >
            Browse our eSIM Packages
          </FooterLink>
        </Card>
      </div>
    );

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

export default CheckoutPage;
