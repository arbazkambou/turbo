import { useState } from "react";
import { useRegisterFormSchema } from "../schemas/useRegisterFormSchema";
import { useMutation } from "@tanstack/react-query";
import {
  registerUser,
  sendOTP,
} from "@workspace/core/services/auth/auth.services";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { RegisterFormInputs } from "@workspace/core/lib/zod/RegisterFormSchema";

export function useRegister() {
  const [isOTPSent, setIsOTPSent] = useState(false);
  const [isOTPResending, setIsOTPResending] = useState(false);
  const form = useRegisterFormSchema(isOTPSent);
  const router = useRouter();

  const { mutate: sendOTPApi, isPending: isSendingOTP } = useMutation({
    mutationFn: sendOTP,
    onSuccess: (data) => {
      if (data.status) {
        toast.success("OTP has been sent to your email. Please Verify it.");
        setIsOTPSent(true);
        form.resetField("otp");
        return;
      }

      toast.error(data.message);
    },

    onError: (err) => toast.error(err.message),

    onSettled: () => {
      setIsOTPResending(false);
    },
  });

  const { mutate: registerUserApi, isPending: isUserRegistering } = useMutation(
    {
      mutationFn: registerUser,
      onSuccess: (data) => {
        if (data.status) {
          toast.success("You account is created successfully.");
          form.reset();
          router.push("/");
          return;
        }

        if ("message" in data) {
          toast.error(data.message);
        }
      },
    }
  );

  function onRegisterFormSubmit(values: RegisterFormInputs) {
    if (!isOTPSent) {
      sendOTPApi({ email: values.email, password: values.password });
    } else {
      registerUserApi({
        email: values.email,
        password: values.password,
        name: values.name,
        otp: values.otp!,
      });
    }
  }

  function resendOTP() {
    const email = form.getValues("email");
    const password = form.getValues("password");

    if (email && password) {
      setIsOTPResending(true);
      sendOTPApi({ email, password });
    } else {
      toast.error("Please enter email and password.");
    }
  }

  const isLoading = isSendingOTP || isOTPResending || isUserRegistering;

  return {
    form,
    onRegisterFormSubmit,
    isLoading,
    isOTPSent,
    resendOTP,
    isSendingOTP,
    isOTPResending,
  };
}
