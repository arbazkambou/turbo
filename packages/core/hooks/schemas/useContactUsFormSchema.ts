import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactUsFormSchema } from "@workspace/core/lib/zod/ContactUsFormSchema";

export function useContactUsFormSchema() {
  const form = useForm<z.infer<typeof contactUsFormSchema>>({
    resolver: zodResolver(contactUsFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      phone: "",
      description: "",
    },
  });
  return form;
}
