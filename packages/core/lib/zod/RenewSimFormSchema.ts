import { z } from "zod";

export const renewSimFormSchema = z.object({
  iccid: z
    .string()
    .min(1, "Please enter a valid ICCID")
    .max(50, "Please enter a valid ICCID"),
});

export type RenewSimInputs = z.infer<typeof renewSimFormSchema>;
