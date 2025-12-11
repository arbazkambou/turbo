"use client";

import { useWalletRefill } from "@workspace/core/hooks/refill/useWalletRefill";
import { Button } from "@workspace/ui/components/button";
import { Form } from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import { HandCoins } from "lucide-react";
import SpinnerMini from "../shared/SpinnerMini";

function RefillForm() {
  const { form, register, errors, handleSubmit, onSubmit, isRefilling } =
    useWalletRefill();

  return (
    <Form {...form}>
      <form
        className="relative flex items-start gap-2"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="relative flex w-full flex-col gap-0.5">
          <Input
            placeholder="Enter Amount to Refill"
            type="number"
            className="w-full rounded-pill xl:w-[294px]"
            {...register("amount")}
            disabled={isRefilling}
          />

          {errors.amount && (
            <p className="text-destructive">{errors.amount.message}</p>
          )}

          <input type="hidden" {...register("landing_redirect_url")} />
        </div>

        <Button
          className="rounded-full !px-5 !py-3.5 font-600 shadow-none"
          size="md"
          type="submit"
          disabled={isRefilling}
        >
          {isRefilling ? (
            <SpinnerMini />
          ) : (
            <>
              {" "}
              <HandCoins size={24} className="shrink-0" /> Pay
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}

export default RefillForm;
