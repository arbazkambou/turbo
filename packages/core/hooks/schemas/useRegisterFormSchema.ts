import { zodResolver } from "@hookform/resolvers/zod";
import {
  getRegisterFormSchema,
  RegisterFormInputs,
} from "@workspace/core/lib/zod/RegisterFormSchema";
import { useForm } from "react-hook-form";

export function useRegisterFormSchema(isOTPSent: boolean) {
  const form = useForm<RegisterFormInputs>({
    resolver: zodResolver(getRegisterFormSchema(isOTPSent)),
    defaultValues: {
      name: "",
      email: "",
      confirmPassword: "",
      password: "",
      otp: "",
      // phoneNumber: "",
    },
  });

  return form;
}
