"use client";

import CartItemsList from "@/components/purchase/CartItemsList";
import CheckoutSummary from "@/components/purchase/CheckoutSummary";
import OrderItem from "@/components/purchase/OrderItem";
import PaymentMethods from "@/components/purchase/PaymentMethods";
import TrustpilotWidget from "@/components/third-party/TrustpilotWidget";
import { useCartActions } from "@workspace/core/hooks/cart/useCartActions";
import { Card } from "@workspace/ui/components/card";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { ShoppingCart } from "lucide-react";

function CheckoutDetail() {
  // const { promoCodeData, setPromoCodeData } = usePromoCode();

  const { totalCartPrice, isCartDetailLoading } = useCartActions();

  //Api to facilitate auth purchase flow,
  //1. if data.payment_intent=true then its means user does not have enough balance to purchase bundles, in this case it will be redirect to stripe page
  //2. if data.payment_intent=false then its means user have enough balance to purchase bundle
  // const { mutate: purchasePackagesApi, isPending: isPurchasing } = useMutation({
  //   mutationFn: purchasePackages,
  //   onSuccess: async (data) => {
  //     if (data) {
  //       Cookies.set("isPurchase", "true");
  //       if (data.payment_intent) {
  //         Cookies.set("isPaymentFromStripe", "true");
  //         toast.success("Redirecting to stripe...");
  //         await delay(1000);
  //         setShowZipImeiModel(false);
  //         router.push(data.payment_intent);
  //         return;
  //       }
  //       toast.success(data.message);
  //       setShowZipImeiModel(false);
  //       form.reset();
  //       setPromoCodeData(null);
  //       await delay(1000);
  //       router.push("/sim-buy-thank-you/?status=true");
  //     }
  //   },

  //   onError: (error) => {
  //     toast.error(error.message);
  //   },
  // });

  //Fetch checkout summary detail and also sync with the cart items changes
  // const { isLoading: isSummaryLoading, data: checkoutSummary } = useQuery({
  //   queryKey: [
  //     "checkout-summary",
  //     totalCartPrice,
  //     totalCartItems,
  //     promoCodeData,
  //   ],
  //   queryFn: () =>
  //     applyPromoCode({
  //       cartItems: cartItems,
  //       promoCode: promoCodeData ? promoCodeData.promo_code : null,
  //     }),

  //   enabled: isAuthenticated && !isAuthLoading,
  // });

  return (
    <>
      <div className="order-1 flex flex-col items-center">
        <Card className="flex w-full flex-col gap-5 rounded-[15px] border border-grey px-1 py-5 sm:p-5">
          {/* Heading  */}
          <div className="flex items-center gap-[15px] ps-2">
            <ShoppingCart size={28} />
            <p className="text-[25px] font-500">Order Summary</p>
          </div>
          {/* Cart Items Table  */}
          <CartItemsList />
          {/* pricing  */}
          <div className="flex flex-col gap-3 px-2">
            <p className="font-montserrat text-[22px] font-500">Pricing</p>
            <OrderItem className="border border-primary/30 bg-primary/10 py-1 text-base font-500">
              <p>Sub Total</p>

              {isCartDetailLoading ? (
                <Skeleton className="h-[16px] w-[60px] rounded-pill bg-primary/20" />
              ) : (
                <p>$ {totalCartPrice}</p>
              )}
            </OrderItem>
          </div>
          {/* this component is handling promo code related logis  */}
          {/* <ApplyCouponCode
            promoCodeData={promoCodeData}
            setPromoCodeData={setPromoCodeData}
            couponContainerStyle="mb-0 !mx-2"
            titleStyle="text-[16px] leading-none"
            inputStyle="!py-1.5"
            buttonStyle="!py-2 !text-sm"
            couponTextStyle="text-sm !mx-2"
            couponBadgeStyle="py-0 px-2"
            discountTextStyle="text-sm"
            setIsPromoApplying={setIsPromoApplying}
          /> */}
          <OrderItem className="mx-2 border border-primary/30 bg-background py-1 text-base font-500">
            <p>Total</p>

            {isCartDetailLoading ? (
              <Skeleton className="h-[16px] w-[60px] rounded-pill bg-primary/20" />
            ) : (
              <p>${totalCartPrice}</p>
            )}
          </OrderItem>

          <CheckoutSummary />

          {/* 
            this button is responsible for calling purchase api logic
            1. if user have phonico and ultimate packages then it will show a popup to facilitate user to enter his imei and zip code 
            2. if user does not have phonico or ultimate packages then it will call the purchase packages api 
        */}

          {/*checkout terms and conditions text */}
          {/* {!isAuthLoading && isAuthenticated && checkoutSummary && (
            <CheckoutTermsConditionMessage
              checkouSummary={checkoutSummary.data}
            />
          )} */}
        </Card>

        {/* payment methods logos  */}
        {/* {!isAuthLoading && isAuthenticated && <PaymentMethods />} */}

        {/* this modal is responsible for taking zip code and imei number from user in case if user have phonico or ultimate package in there cart items list and then calls the purchase packages api*/}

        <Card className="flex w-full flex-col rounded-[15px] border px-1 py-5 sm:p-5 mt-10">
          <TrustpilotWidget className="mt-4 w-full" />
          <PaymentMethods />
        </Card>
      </div>
    </>
  );
}

export default CheckoutDetail;
