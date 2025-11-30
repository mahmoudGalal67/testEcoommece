import { useSelector, useDispatch } from "react-redux";
import {
  getGuestCart,
  saveGuestCart,
  clearGuestCart,
} from "@/utilis/cartStorage";
import {
  useAddToCartMutation,
  useSyncGuestCartMutation,
  useGetCartQuery,
} from "@/services/cartApi";
import { clearGuestCart as clearGuestCartState } from "@/features/cart/cartSlice";

export const useCart = () => {
  const { token } = useSelector((state: any) => state.auth);
  const [addToCart] = useAddToCartMutation();
  const [syncCart] = useSyncGuestCartMutation();
  const dispatch = useDispatch();

  const { data: serverCart } = useGetCartQuery(undefined, {
    skip: !token,
  });

  // Add item to cart (guest or user)
  const handleAddToCart = async (variant_id: number, quantity = 1) => {
    if (token) {
      await addToCart({ variant_id, quantity });
    } else {
      const cart = getGuestCart();
      const existing = cart.find((i: any) => i.variant_id === variant_id);
      if (existing) existing.quantity += quantity;
      else cart.push({ variant_id, quantity });
      saveGuestCart(cart);
    }
  };

  // Sync guest cart after login
  const handleSyncCart = async () => {
    const guestCart = getGuestCart();
    if (guestCart.length > 0 && token) {
      await syncCart({ items: guestCart });
      clearGuestCart();
      dispatch(clearGuestCartState());
    }
  };

  return {
    handleAddToCart,
    handleSyncCart,
    cartItems: token ? serverCart?.items || [] : getGuestCart(),
  };
};
