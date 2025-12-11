"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  walletRefill,
  walletRefresh,
} from "@workspace/core/services/refill/refill.services";
import { queryKeys } from "@workspace/core/constants/queries.keys";
import { useRefillFormSchema } from "@workspace/core/hooks/schemas/useRefillFormSchema";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { RefillFormInputs } from "@workspace/core/lib/zod/refillFormSchema";
import { toast } from "sonner";
import { useWalletRefresh } from "./useWalletRefresh";

export function useWalletRefill() {
  const form = useRefillFormSchema();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = form;

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const walletRefreshMutation = useWalletRefresh();

  const queryClient = useQueryClient();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    const url =
      typeof window !== "undefined" ? `${window.location.origin}/refill` : "";

    setValue("landing_redirect_url", url, { shouldValidate: true });
  }, [setValue]);

 
  useEffect(() => {
    if (!hydrated) return;

    const status = searchParams.get("status");
    const tid = searchParams.get("tid");

    if (!status) return;

    if (status === "success" || status === "true") {
      toast.success("Wallet refill successful");

      if (tid) {
        walletRefreshMutation.mutate(String(tid));
      }
    } else if (status === "false" || status === "failed") {
      toast.error("Payment failed. Please try again.");
    }

    const params = new URLSearchParams(searchParams.toString());
    params.delete("status");
    params.delete("tid");

    const cleanUrl = params.toString() ? `${pathname}?${params}` : pathname;
    router.replace(cleanUrl, { scroll: false });
  }, [hydrated, searchParams, pathname, router]);

  const mutation = useMutation({
    mutationFn: walletRefill,

    onSuccess: (response: any) => {
      if (!response?.status)
        return toast.error(response?.message || "Something went wrong");

      const checkoutUrl = response?.data?.data?.stripe_checkout_url;
      if (!checkoutUrl) return toast.error("Stripe checkout URL missing");

      toast.success("Redirecting to Stripe...");
      router.push(checkoutUrl);
    },

    onError: (error: any) => {
      toast.error(error?.message || "Server error. Please try again");
    },
  });

  const onSubmit = (values: RefillFormInputs) => {
    if (mutation.isPending) return;

    mutation.mutate({
      amount: String(values.amount),
      landing_redirect_url: values.landing_redirect_url,
    });
  };

  return {
    form,
    register,
    errors,
    handleSubmit,
    onSubmit,
    isRefilling: mutation.isPending,
  };
}
