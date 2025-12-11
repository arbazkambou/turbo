"use server";

import { queryKeys } from "@workspace/core/constants/queries.keys";
import { globalErrorHandler } from "@workspace/core/helpers/apiHandlers";
import { api } from "@workspace/core/lib/API";
import { auth } from "@workspace/core/lib/NextAuth";
import { CartState } from "@workspace/core/lib/redux/slices/cartSlice";
import { ApiResponse } from "@workspace/core/types/services/api/api.types";
import {
  CheckoutSummary,
  CheckoutSummaryResponse,
  PurchasePackageDataType,
  PurchasePackagesInputs,
  PurchasePackagesResponse,
} from "@workspace/core/types/services/purchase/purchase.types";

export async function purchasePackages({
  promo_code,
  redirect_url,
  cartItems,
}: PurchasePackagesInputs): Promise<ApiResponse<PurchasePackageDataType>> {
  const session = await auth();

  try {
    const bundles = cartItems.map((item) => ({
      id: item.id,
      quantity: item.quantity,
    }));

    const data = await api<PurchasePackagesResponse>(
      "/cart/checkout",
      session?.accessToken,
      {
        body: { bundles, promo_code, redirect_url },
        method: "POST",
        next: { tags: [queryKeys.purchase.purchasePackages] },
      }
    );

    return { status: true, data: data.data };
  } catch (error) {
    return { status: false, message: globalErrorHandler(error) };
  }
}

export async function getCheckoutSummary({
  cartItems,
}: {
  cartItems: CartState[];
}): Promise<ApiResponse<CheckoutSummary>> {
  const session = await auth();

  const bundles = cartItems.map((item) => ({
    id: item.id,
    quantity: item.quantity,
  }));

  try {
    const data = await api<CheckoutSummaryResponse>(
      "/cart/checkout/summary",
      session?.accessToken,
      {
        body: { bundles },
        method: "POST",
        next: { tags: [queryKeys.purchase.checkoutSummary] },
      }
    );

    return { status: true, data: data.data };
  } catch (error) {
    return { status: false, message: globalErrorHandler(error) };
  }
}
