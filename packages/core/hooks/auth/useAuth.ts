import { LoginUserInputs } from "@workspace/core/types/services/auth/auth.types";
import { signIn, signOut, useSession } from "next-auth/react";

export function useAuth() {
  const { data: session, status } = useSession();

  const isAuthLoading = status === "loading";
  const isAuthenticated = status === "authenticated";

  function logOut() {
    signOut();
  }

  async function login({ ...inputs }: LoginUserInputs) {
    const { error } = await signIn("credentials", {
      ...inputs,
      redirect: false,
    });

    if (error) {
      if (error === "CredentialsSignin") {
        throw new Error("Invalid login details.");
      } else {
        throw new Error("Something went wrong while login.");
      }
    }
  }

  return { isAuthLoading, isAuthenticated, session, logOut, login };
}
