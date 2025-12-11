"use client";

import UserBalanceSkelton from "@/components/ui/skeltons/UserBalanceSkelton";
import { useUser } from "@workspace/core/hooks/user/useUser";
import { Wallet } from "lucide-react";

function UserBalance() {
  const { isLoading, error, data: user } = useUser();

  if (isLoading) {
    return <UserBalanceSkelton />;
  }

  if (error) {
    throw new Error(error.message);
  }

  return (
    <div
      className={`flex  justify-between  rounded-[15px] bg-primary-gradient px-[33px] py-[26px] leading-none text-background flex-row items-center gap-6`}
    >
      <div>
        <p className={`text-[40px]! font-700`}>${user?.balance}</p>
        <p className={`text-body-sm mt-3 font-400 `}>Current Balance</p>
      </div>
      <div>
        <Wallet size={30} />
      </div>
    </div>
  );
}

export default UserBalance;
