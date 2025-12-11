import { Button } from "@workspace/ui/components/button";
import { SheetHeader, SheetTitle } from "@workspace/ui/components/sheet";
// import { usePromoCode } from "@/providers/PromoCodeProvider";
// import { getTotalCartPrice } from "@/redux/slices/cartSlice";
import { ShoppingCart } from "lucide-react";
// import ApplyCouponCode from "./ApplyCouponCode";
import CartItem from "@/components/cart/CartItem";
import PrimaryButton from "@/components/ui/buttons/PrimaryButton";
import FooterLink from "@/components/ui/links/FooterLink";
import { useCartActions } from "@workspace/core/hooks/cart/useCartActions";
import Link from "next/link";

function CartDetail() {
  // const { promoCodeData, setPromoCodeData } = usePromoCode();
  // const [isPromoApplying, setIsPromoApplying] = useState(false);
  // const router = useRouter();

  const { totalCartItems, totalCartPrice, setShowCartDetail } =
    useCartActions();

  return totalCartItems.length !== 0 ? (
    <>
      <SheetHeader className="!h-max border-b px-6 pb-4 pt-6">
        <SheetTitle className="flex items-center gap-2.5 font-montserrat">
          <ShoppingCart size={24} />
          Review Your Cart
        </SheetTitle>
      </SheetHeader>

      {/* Cart Items */}
      <div className="flex flex-grow flex-col justify-start gap-4 overflow-auto py-4 scrollbar-thin">
        {totalCartItems.map((item, index) => (
          <CartItem cartItem={item} key={index} />
        ))}
      </div>

      {/* Coupon and Checkout */}
      <div className="border-t px-4 pb-3 pt-3 sm:px-6">
        {/* <ApplyCouponCode
          promoCodeData={promoCodeData}
          setPromoCodeData={setPromoCodeData}
          setIsPromoApplying={setIsPromoApplying}
        /> */}

        {/* Subtotal */}
        <div className="mb-2 flex items-center justify-between">
          <p className="font-montserrat text-lg font-semibold">Sub Total</p>
          <span className="flex items-center justify-center rounded-[6px] bg-primary/15 px-[12px] py-[4px] text-base font-medium text-primary">
            ${totalCartPrice}
          </span>
        </div>

        {/* Checkout Button */}
        <div className="flex flex-col gap-1.5">
          <Link
            href={"/checkout"}
            className="w-full"
            onClick={() => setShowCartDetail(false)}
          >
            <PrimaryButton
              className="bg-primary text-primary-foreground w-full"
              role="link"
            >
              Checkout
            </PrimaryButton>
          </Link>

          <Button
            variant={"ghost"}
            size={"sm"}
            className="text-base hover:text-primary border-dashed!"
            onClick={() => {
              setShowCartDetail(false);
            }}
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    </>
  ) : (
    <div className="ms-6 mt-4 flex flex-col gap-2">
      <h2 className="text-lg font-semibold">Your cart is empty</h2>
      <p className="mt-2 text-sm">
        You haven't added any eSIM packages yet. Start exploring our plans to
        get connected!
      </p>

      <FooterLink
        href={"/esim"}
        className="text-primary underline underline-offset-4"
        onClick={() => setShowCartDetail(false)}
      >
        Browse our eSIM Packages
      </FooterLink>
    </div>
  );
}

export default CartDetail;
