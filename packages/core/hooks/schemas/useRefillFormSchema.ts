import { zodResolver } from "@hookform/resolvers/zod";
import { RefillFormInputs, refillFormSchema } from "@workspace/core/lib/zod/refillFormSchema";
import { useForm } from "react-hook-form";

export function useRefillFormSchema() {
  return useForm<RefillFormInputs>({
    resolver: zodResolver(refillFormSchema),
    defaultValues: {
      amount: 0,
      landing_redirect_url: "",
    },
  });
}
