import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  loginFormInputs,
  loginFormSchema,
} from "@workspace/core/lib/zod/LoginFormSchema";

export function useLoginFormSchema() {
  const form = useForm<loginFormInputs>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { email: "", password: "" },
  });
  return form;
}
