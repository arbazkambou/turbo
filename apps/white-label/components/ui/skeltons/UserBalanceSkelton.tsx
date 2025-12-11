import { Skeleton } from "@workspace/ui/components/skeleton";
import { Wallet } from "lucide-react";

function UserBalanceSkelton() {
  return (
    <div
      className={`flex  justify-between  rounded-[15px] bg-primary-gradient px-[33px] py-[26px] leading-none text-background flex-row items-center gap-6`}
    >
      <div>
        <Skeleton className="h-[25px] w-[100px] bg-background/70" />
        <p className={`text-body-sm mt-3 font-400 `}>Current Balance</p>
      </div>
      <div>
        <Wallet size={30} />
      </div>
    </div>
  );
}

export default UserBalanceSkelton;
