import { useMutation } from "@tanstack/react-query";
import { loginFormInputs } from "@workspace/core/lib/zod/LoginFormSchema";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { useLoginFormSchema } from "../schemas/useLoginFormSchema";
import { useAuth } from "./useAuth";

export function useLogin() {
  const router = useRouter();
  const form = useLoginFormSchema();
  const { login, isAuthenticated } = useAuth();

  const { isPending: isLoggingIn, mutate: loginUserApi } = useMutation({
    mutationFn: login,
    onSuccess: () => {
      toast.success("Login Successfully");
      window.location.href = "/";
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  function onSubmit(values: loginFormInputs) {
    loginUserApi({ ...values });
  }

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated]);

  return { isLoggingIn, onLoginFormSubmit: onSubmit, form, loginUserApi };
}
