// @ts-nocheck

import NextAuth, { type NextAuthResult } from "next-auth";
import { AdapterUser } from "next-auth/adapters";
import Credentials from "next-auth/providers/credentials";
import { loginUser } from "../services/auth/auth.services";
import {
  AuthenticatedUser,
  LoginUserInputs,
} from "../types/services/auth/auth.types";
import { globalErrorHandler } from "../helpers/apiHandlers";

const authOptions = {
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
        // token: { label: "token", type: "text" },
      },

      async authorize(credentials) {
        if (!credentials) return null;

        const { email, password } = credentials as LoginUserInputs;

        let data;

        try {
          data = await loginUser({ email, password });

          return {
            access_token: data.access_token,
            ...data.user,
          };
        } catch (error) {
          const message = globalErrorHandler(error);
          if (message === "Something went wrong!") {
            throw new Error("Something went wrong!");
          }
        }

        return null;
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.access_token;
        token.user = user;
      }
      return token;
    },

    async session({ session, token }) {
      if (token) {
        session.accessToken = token.accessToken as string;
        session.user = token.user as AuthenticatedUser & AdapterUser;
      }
      return session;
    },
  },

  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24 * 7,
  },

  pages: {
    signIn: "/login",
  },
};

const result = NextAuth(authOptions);

export const handlers: NextAuthResult["handlers"] = result.handlers;
export const auth: NextAuthResult["auth"] = result.auth;
export const signIn: NextAuthResult["signIn"] = result.signIn;
export const signOut: NextAuthResult["signOut"] = result.signOut;
