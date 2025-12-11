import SpinnerMini from "@/components/shared/SpinnerMini";
import { useCartActions } from "@workspace/core/hooks/cart/useCartActions";
import { usePurchasePackages } from "@workspace/core/hooks/purchase/usePurchasePackages";
import { Button } from "@workspace/ui/components/button";
import { ArrowUpRight } from "lucide-react";

type PropsType = {
  amountDeductFromCard: number;
};

function CheckoutButton({ amountDeductFromCard }: PropsType) {
  const { mutate: purchasePackagesApi, isPending: isPurchasing } =
    usePurchasePackages();

  const { totalCartItems } = useCartActions();

  function handleClick() {
    let redirect_url = "";
    if (typeof window !== undefined) {
      redirect_url = `${window.location.origin}/sim-buy-thank-you/`;
    }

    purchasePackagesApi({
      cartItems: totalCartItems,
      redirect_url,
      promo_code: null,
    });
  }

  return (
    <Button
      className={`group flex w-full items-center gap-3 text-sm bg-primary text-primary-foreground hover:text-primary-foreground`}
      disabled={isPurchasing}
      onClick={handleClick}
    >
      {isPurchasing ? (
        <SpinnerMini />
      ) : (
        <>
          {amountDeductFromCard === 0
            ? "Purchase Now"
            : "Go to Secure Checkout"}
          <ArrowUpRight
            className="transition group-hover:rotate-45"
            size={20}
          />
        </>
      )}
    </Button>
  );
}

export default CheckoutButton;
