import OrderItem from "@/components/purchase/OrderItem";
import { Button } from "@workspace/ui/components/button";
import { Skeleton } from "@workspace/ui/components/skeleton";

function CheckoutSummarySkelton() {
  return (
    <>
      <OrderItem className="mx-2">
        <Skeleton className="h-[16px] w-[80px] rounded-pill bg-primary/20" />
        <Skeleton className="h-[16px] w-[80px] rounded-pill bg-primary/20" />
      </OrderItem>
      <OrderItem className="mx-2">
        <Skeleton className="h-[16px] w-[80px] rounded-pill bg-primary/20" />
        <Skeleton className="h-[16px] w-[80px] rounded-pill bg-primary/20" />
      </OrderItem>
      <Button disabled>
        <Skeleton className="h-[16px] w-[100px] rounded-pill bg-background/70" />
      </Button>
    </>
  );
}

export default CheckoutSummarySkelton;
