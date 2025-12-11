"use client";

import OrLine from "@/components/auth/OrLine";
import TogglePasswordButton from "@/components/ui/buttons/TogglePasswordButton";
import { useRegister } from "@workspace/core/hooks/auth/useRegister";
import { useTogglePassword } from "@workspace/core/hooks/ui/useTogglePassword";
import { Button } from "@workspace/ui/components/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@workspace/ui/components/input-otp";
import { Spinner } from "@workspace/ui/components/spinner";
// import LoginRedirectionModal from "./LoginRedirectionModal";
// import SocialLogins from "./SocialLogins";

function RegisterForm() {
  const { showPassword, togglePasswordVisibility } = useTogglePassword();

  const {
    form,
    onRegisterFormSubmit,
    isLoading,
    isOTPSent,
    resendOTP,
    isSendingOTP,
    isOTPResending,
  } = useRegister();

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onRegisterFormSubmit)}
          className="flex flex-col gap-8"
        >
          <h1 className="text-h1-base font-500">Sign up now</h1>

          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder=""
                      type="text"
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormLabel>Name</FormLabel>
                </div>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder=""
                      type="email"
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormLabel>Email</FormLabel>
                </div>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder=""
                      autoComplete="new-password"
                      type={showPassword ? "text" : "password"}
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormLabel>Password</FormLabel>
                </div>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <>
                <FormItem>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder=""
                        autoComplete="new-password"
                        type={showPassword ? "text" : "password"}
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormLabel>Confirm Password</FormLabel>
                    <TogglePasswordButton
                      showPassword={showPassword}
                      togglePasswordVisibility={togglePasswordVisibility}
                    />
                  </div>
                  <FormMessage />
                </FormItem>
              </>
            )}
          />

          {isOTPSent && (
            <div className="flex flex-col gap-1.5">
              <FormField
                control={form.control}
                name="otp"
                disabled={isLoading}
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <label className="mb-2 block text-sm text-muted-foreground">
                          Enter OTP that you’ve received on your email
                        </label>

                        <InputOTP maxLength={4} {...field} disabled={isLoading}>
                          <InputOTPGroup>
                            <InputOTPSlot index={0} />
                            <InputOTPSlot index={1} />
                            <InputOTPSlot index={2} />
                            <InputOTPSlot index={3} />
                          </InputOTPGroup>
                        </InputOTP>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                size="sm"
                className="w-max"
                onClick={resendOTP}
                type="button"
                disabled={isLoading}
              >
                {isSendingOTP ? <Spinner /> : "Resend OTP"}
              </Button>
            </div>
          )}

          <Button
            type="submit"
            disabled={isLoading}
            className="hover:bg-primary/90 hover:text-background flex items-center justify-center"
          >
            {isLoading && !isOTPResending ? <Spinner /> : "Register"}
          </Button>
          <OrLine />
        </form>
      </Form>
      {/* <div className="mt-[2rem]">
        <SocialLogins isAffiliate={isAffiliate} />
      </div> */}
    </>
  );
}

export default RegisterForm;
