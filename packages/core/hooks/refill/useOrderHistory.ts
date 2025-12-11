import { useQuery } from "@tanstack/react-query";
import { getOrderHistory } from "@workspace/core/services/refill/refill.services";
import { Order } from "@workspace/core/types/services/purchase/OrderHistory";

export default function useOrderHistory({ enabled = true }: { enabled: boolean }) {
  const {
    data: apiResponse,
    isLoading,
    refetch,
    isRefetching,
    isSuccess: isOrdersFetched,
  } = useQuery({
    queryKey: ["order-history"],
    queryFn: getOrderHistory,
    enabled,
  });
  const data: Order[] = Array.isArray(apiResponse)
    ? apiResponse
    : apiResponse?.status
    ? (apiResponse.data as Order[]) || []
    : [];

  return { data, isLoading, refetch, isRefetching, isOrdersFetched };
}