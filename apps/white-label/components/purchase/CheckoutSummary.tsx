"use client";

import OrderItem from "@/components/purchase/OrderItem";
import CheckoutSummarySkelton from "@/components/ui/skeltons/CheckoutSummarySkelton";
import { useCheckoutSummary } from "@workspace/core/hooks/purchase/useCheckoutSummary";
import CheckoutButton from "./CheckoutButton";
import CheckoutTermsConditionMessage from "./CheckoutTermsConditionMessage";

function CheckoutSummary() {
  const { data: summary, error, isLoading } = useCheckoutSummary();

  if (isLoading) return <CheckoutSummarySkelton />;

  if (error) throw new Error(error.message);

  const { amount_deducted_from_wallet, amount_deducted_from_card } = summary!;

  return (
    <>
      <>
        <OrderItem className="mx-2 border border-primary/30 bg-background py-1 text-base font-500">
          <p>Pay From Wallet</p>
          <p>${amount_deducted_from_wallet?.toFixed(2)}</p>
        </OrderItem>

        <OrderItem className="bg-primary/ mx-2 border border-primary/30 bg-background py-1 text-base font-500">
          <p>To Pay on Checkout</p>
          <p>${amount_deducted_from_card?.toFixed(2)}</p>
        </OrderItem>
      </>
      <CheckoutButton amountDeductFromCard={amount_deducted_from_card} />
      <CheckoutTermsConditionMessage
        amountDeductFromCard={amount_deducted_from_card}
      />
    </>
  );
}

export default CheckoutSummary;
