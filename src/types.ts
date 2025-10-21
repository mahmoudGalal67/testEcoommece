import { z } from "zod";

// ProductType

export type ProductType = {
  id: string | number;
  seller_id: string | number;
  name: string;
  slug: string;
  description: string;
  base_price: number;
  is_featured: boolean;
  is_active: boolean;
  variants: variantType[];
};

export type categoryType = {
  id: number;
  name: string;
  parent_id?: string;
  slug?: string;
  icon?: string;
};

export type variantType = {
  id: string | number;
  product_id: string | number;
  color: { name: string; hex: string };
  size: { name: string; code: string };
  price: string | number;
  stock: string | number;
  images: imageType[];
};
export type imageType = {
  id: string | number;
  variant_id: string | number;
  file_path: string;
};
export type ProductsType = ProductType[];

// VariantsTpes

export type VariantColor = { name: string; hex: string };
export type VariantSize = { name: string; code: string };

export type GroupedVariant = {
  size: VariantSize;
  colors: {
    variant_id: string | number;
    color: VariantColor;
    images: string[];
    price: string | number;
    stock: string | number;
  }[];
};

export type CartItemType = ProductType & {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
};

export type CartItemsType = CartItemType[];

export const shippingFormSchema = z.object({
  name: z.string().min(1, "Name is required!"),
  email: z.email().min(1, "Email is required!"),
  phone: z
    .string()
    .min(7, "Phone number must be between 7 and 10 digits!")
    .max(10, "Phone number must be between 7 and 10 digits!")
    .regex(/^\d+$/, "Phone number must contain only numbers!"),
  address: z.string().min(1, "Address is required!"),
  city: z.string().min(1, "City is required!"),
});

export type ShippingFormInputs = z.infer<typeof shippingFormSchema>;

export const paymentFormSchema = z.object({
  cardHolder: z.string().min(1, "Card holder is required!"),
  cardNumber: z
    .string()
    .min(16, "Card Number is required!")
    .max(16, "Card Number is required!"),
  expirationDate: z
    .string()
    .regex(
      /^(0[1-9]|1[0-2])\/\d{2}$/,
      "Expiration date must be in MM/YY format!"
    ),
  cvv: z.string().min(3, "CVV is required!").max(3, "CVV is required!"),
});

export type PaymentFormInputs = z.infer<typeof paymentFormSchema>;

export type CartStoreStateType = {
  cart: CartItemsType;
  hasHydrated: boolean;
};

export type CartStoreActionsType = {
  addToCart: (product: CartItemType) => void;
  removeFromCart: (product: CartItemType) => void;
  clearCart: () => void;
};
