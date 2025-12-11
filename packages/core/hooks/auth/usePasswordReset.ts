// usePasswordReset.ts
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  sendPasswordResetData,
  sendPasswordResetPin,
} from "@workspace/core/services/auth/auth.services";
import { usePasswordResetFormSchema } from "../schemas/usePasswordResetFormSchema";
import { getPasswordResetFormSchema } from "@workspace/core/lib/zod/PasswordResetFormSchema";
import z from "zod";

export function usePasswordReset() {
  const [isOTPSent, setIsOTPSent] = useState(false);
  const [isOTPResending, setIsOTPResending] = useState(false);
  const router = useRouter();

  const form = usePasswordResetFormSchema(isOTPSent);
  const { getValues, resetField } = form;

  const { mutate: sendOTP, isPending: isSendingOTP } = useMutation({
    mutationFn: sendPasswordResetPin,
    onSuccess: (res) => {
      if (!res.status) {
        toast.error(res.message);
        return;
      }
      toast.success(res.message);
      setIsOTPSent(true);
      resetField("otp");
    },
    onError: (err) => toast.error(err.message),
    onSettled: () => {
      setIsOTPResending(false);
    },
  });

  const { mutate: resetPassword, isPending: isResetting } = useMutation({
    mutationFn: sendPasswordResetData,
    onSuccess: (res) => {
      if (!res.status) {
        toast.error(res.message);
        return;
      }
      toast.success(res.message);
      router.push("/login");
    },
    onError: (err) => toast.error(err.message),
  });

  function onSubmit(
    values: z.infer<ReturnType<typeof getPasswordResetFormSchema>>
  ) {
    if (!isOTPSent) return sendOTP(values.email);

    return resetPassword({
      email: values.email,
      password: values.password!,
      password_confirmation: values.confirmPassword!,
      token: values.otp!,
    });
  }

  function resendOTP() {
    const email = getValues("email");
    setIsOTPResending(true);
    if (!email) return toast.error("Please enter your email");

    sendOTP(email);
  }

  const isLoading = isOTPResending || isSendingOTP || isResetting;

  return {
    form,
    onSubmit,
    resendOTP,
    isSendingOTP,
    isResetting,
    isOTPSent,
    isOTPResending,
    isLoading,
  };
}
