"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { walletRefresh } from "@workspace/core/services/refill/refill.services";
import { toast } from "sonner";
import { refillKeys } from "@workspace/core/constants/refill.keys";
import { queryKeys } from "@workspace/core/constants/queries.keys";

export function useWalletRefresh() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (tid: string) => walletRefresh(tid),

    onSuccess: () => {
      toast.success("Wallet refreshed");

      queryClient.invalidateQueries({ queryKey: refillKeys.orderHistory });
      queryClient.invalidateQueries({ queryKey: [queryKeys.user.get] });
    },

    onError: () => {
      toast.error("Could not refresh wallet balance");
    },
  });
}
