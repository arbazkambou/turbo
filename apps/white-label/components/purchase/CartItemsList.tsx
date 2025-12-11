import CartItem from "@/components/purchase/CartItem";
import { useCartActions } from "@workspace/core/hooks/cart/useCartActions";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import { CartItemsListSkelton } from "./CartItemsListSkelton";

function CartItemsList() {
  const { totalCartItems, isCartDetailLoading } = useCartActions();
  return (
    <Table>
      <TableHeader>
        <TableRow className="text-[10px] font-500 text-foreground-light">
          <TableHead className="w-[150px] text-[12px] font-500 text-foreground-light">
            Product
          </TableHead>
          <TableHead className="text-center text-[12px] font-500 text-foreground-light">
            Quantity
          </TableHead>

          <TableHead className="text-right text-[12px] font-500 text-foreground-light">
            Price
          </TableHead>
        </TableRow>
      </TableHeader>

      {isCartDetailLoading ? (
        <CartItemsListSkelton />
      ) : (
        <TableBody>
          {totalCartItems.map((item, index) => (
            <CartItem cartItem={item} key={index} />
          ))}
        </TableBody>
      )}
    </Table>
  );
}

export default CartItemsList;
