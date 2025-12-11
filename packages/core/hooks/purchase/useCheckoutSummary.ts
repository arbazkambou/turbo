import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@workspace/core/constants/queries.keys";
import { useCartActions } from "@workspace/core/hooks/cart/useCartActions";
import { getCheckoutSummary } from "@workspace/core/services/purchase/purchase.services";

export function useCheckoutSummary() {
  const { totalCartItems } = useCartActions();

  return useQuery({
    queryKey: [queryKeys.purchase.checkoutSummary, totalCartItems],
    queryFn: async () => {
      const res = await getCheckoutSummary({ cartItems: totalCartItems });

      if (!res.status) {
        throw new Error(res.message ?? "Failed to fetch checkout summary");
      }

      return res.data;
    },
    retry: 1,
  });
}
