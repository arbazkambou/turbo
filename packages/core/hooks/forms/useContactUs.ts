import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { postContactUsData } from "@workspace/core/services/support/support.services";
import { toast } from "sonner";
import z from "zod";
import { contactUsFormSchema } from "@workspace/core/lib/zod/ContactUsFormSchema";
import { useContactUsFormSchema } from "../schemas/useContactUsFormSchema";

export function useContactUs() {
  const form = useContactUsFormSchema();

  // ✅ Manage reCAPTCHA token inside the hook
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const isCaptchaVerified = !!recaptchaToken;

  const { mutate: postContactUsDataApi, isPending: isPostingData } =
    useMutation({
      mutationFn: postContactUsData,
      onSuccess: (message) => {
        const msg = typeof message === "string" ? message : message.message;
        form.reset();
        setRecaptchaToken(null); // reset captcha after submission
        toast.success(msg);
      },
      onError: (error: any) => {
        toast.error(error.message);
      },
    });

  function onSubmit(values: z.infer<typeof contactUsFormSchema>) {
    if (!recaptchaToken) {
      alert("Please complete the reCAPTCHA.");
      return;
    }
    postContactUsDataApi({ ...values, "g-recaptcha-response": recaptchaToken });
  }

  // ✅ Expose handler for <GoogleRecaptcha />
  const handleRecaptchaChange = (token: string | null) => {
    setRecaptchaToken(token);
  };

  return {
    form,
    onSubmit,
    isPostingData,
    recaptchaToken,
    isCaptchaVerified,
    handleRecaptchaChange,
  };
}
