import { useMutation } from "@tanstack/react-query";
import { purchasePackages } from "@workspace/core/services/purchase/purchase.services";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Cookies from "js-cookie";

export function usePurchasePackages() {
  const router = useRouter();

  return useMutation({
    mutationFn: purchasePackages,
    onSuccess: async (data) => {
      if (!data.status) {
        toast.error(data.message);
        return;
      }
      Cookies.set("isPurchase", "true");

      if (data.data.open_checkout) {
        toast.success("Redirecting to stripe...");
        router.push(data.data.stripe_checkout_url);
        return;
      }

      toast.success("Your order has been processed!");
      router.push("/sim-buy-thank-you/?status=true");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });
}
