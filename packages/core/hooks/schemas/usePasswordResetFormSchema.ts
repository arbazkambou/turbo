// usePasswordResetFormSchema.ts
import { zodResolver } from "@hookform/resolvers/zod";
import { getPasswordResetFormSchema } from "@workspace/core/lib/zod/PasswordResetFormSchema";
import { useForm } from "react-hook-form";

export function usePasswordResetFormSchema(isOTPSent: boolean) {
  const form = useForm({
    resolver: zodResolver(getPasswordResetFormSchema(isOTPSent)),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      otp: "",
    },
  });

  return form;
}
