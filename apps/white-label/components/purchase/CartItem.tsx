"use client";

import { TableCell, TableRow } from "@workspace/ui/components/table";
import { useCartActions } from "@workspace/core/hooks/cart/useCartActions";
import { CartState } from "@workspace/core/lib/redux/slices/cartSlice";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";

function CartItem({ cartItem }: { cartItem: CartState }) {
  const {
    id,
    name,
    image_url,
    total_price,
    quantity,
    package_type,
    data_quantity,
    data_unit,
    package_validity,
    package_validity_unit,
    unlimited,
  } = cartItem;

  const {
    totalCartQuantity,
    handleIncreaseItemQuantity,
    handleDecreaseItemQuantity,
  } = useCartActions();

  return (
    <TableRow className="bg-background hover:bg-background">
      {/* flag with name  */}
      <TableCell className="bg-background p-1 pb-4 sm:p-2">
        <div className="flex shrink-0 items-center gap-[7px]">
          <div className="relative h-[22px] w-[22px] shrink-0 rounded-full">
            <Image
              src={image_url}
              alt="country flag"
              fill
              sizes="auto"
              className="shrink-0 rounded-full object-cover shadow-md"
            />
          </div>

          <p className="text-[10px] font-500 leading-tight text-foreground sm:min-w-[200px] sm:text-[15px]">
            {package_type === "DATA-VOICE-SMS"
              ? name
              : unlimited
                ? `Unlimited Data for ${package_validity} ${package_validity_unit}`
                : `${data_quantity}${data_unit} eSIM Data for ${package_validity} ${package_validity_unit}`}
          </p>
        </div>
      </TableCell>
      {/* inc dec btns  */}
      <TableCell className="mt-2 bg-background p-1 sm:p-2">
        <div className="flex w-full justify-center">
          <div className="flex w-[54px] shrink-0 items-center justify-between rounded-pill bg-primary p-[3px] leading-none text-background sm:w-[80px] sm:px-[6px] sm:py-[6px]">
            <span
              role="button"
              className="rounded-pill px-0.5 transition-all hover:bg-background/40 sm:px-1.5"
              onClick={() => handleDecreaseItemQuantity(id)}
            >
              <Minus className="h-[12px] w-[12px] sm:h-[15px] sm:w-[15px]" />
            </span>
            <p className="text-[10px] font-500">{quantity}</p>
            <span
              role="button"
              className="rounded-pill px-0.5 transition-all hover:bg-background/40 sm:px-1.5"
              onClick={() => {
                handleIncreaseItemQuantity(id);
              }}
            >
              <Plus className="h-[12px] w-[12px] sm:h-[15px] sm:w-[15px]" />
            </span>
          </div>
        </div>
      </TableCell>

      {/* price  */}
      <TableCell className="bg-background">
        <div className="flex min-w-[60px] items-center justify-end">
          <div className="flex w-max items-center justify-center rounded-[6px] bg-primary/15 px-[8px] py-[6px] text-[10px] font-500 leading-none text-primary sm:px-[10px] sm:py-[6px]">
            ${total_price}
          </div>
        </div>
      </TableCell>
    </TableRow>
  );
}

export default CartItem;
