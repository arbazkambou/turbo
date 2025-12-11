import { z } from "zod";

export const refillFormSchema = z.object({
  amount: z
    .coerce.number({ invalid_type_error: "Amount must be a number" })
    .min(1, "Minimum amount is 1"),
  landing_redirect_url: z.string().url("Invalid URL"),
});

export type RefillFormInputs = z.infer<typeof refillFormSchema>;
