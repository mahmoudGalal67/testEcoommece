"use client";

import { useAddToCartMutation } from "@/services/cartApi";
import { GroupedVariant, ProductType } from "@/types";
import { getGuestCart, saveGuestCart } from "@/utilis/cartStorage";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function groupProductVariants(product: ProductType): GroupedVariant[] {
  const grouped: Record<string, GroupedVariant> = {};

  product.variants.forEach((variant) => {
    const variantImages = variant.images.map((img) => img.file_path);

    // if this size is not in grouped, create it
    if (!grouped[variant.size?.name]) {
      grouped[variant.size?.name] = {
        size: variant.size,
        colors: [],
      };
    }

    // push color with its images
    grouped[variant.size?.code].colors.push({
      variant_id: variant.id,
      color: variant.color,
      images: variantImages,
      price: variant.price,
      stock: variant.stock,
    });
  });
  return Object.values(grouped);
}

const ProductCard = ({ product }: { product: ProductType }) => {
  const productVariants = groupProductVariants(product);
  const [activeSizeIndex, setactiveSizeIndex] = useState(0);
  const [activeColorIndex, setactiveColorIndex] = useState(0);
  const activeVariant = {
    ...productVariants[activeSizeIndex],
    colors: productVariants[activeSizeIndex]?.colors[activeColorIndex],
  };
  const [addToCart] = useAddToCartMutation();
  // @ts-ignore
  const { token } = useSelector((state) => state.auth);
  console.log("token", token);
  const handleAddToCart = async (variant: any) => {
    if (token) {
      await addToCart({
        variant_id: variant.variant_id,
        unit_price: variant.price,
        quantity: 1,
      });
    } else {
      const cart = getGuestCart();
      console.log(cart);
      const existing = cart.find(
        (item: any) => item.variant_id === variant.variant_id
      );
      if (existing) existing.quantity += 1;
      else
        cart.push({
          variant_id: variant.variant_id,
          unit_price: variant.price,
          quantity: 1,
        });
      saveGuestCart(cart);
    }
  };
  return (
    <div className="shadow-lg rounded-lg overflow-hidden">
      {/* IMAGE */}
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-[4/5]">
          <Image
            src={`http://127.0.0.1:8000/storage/${activeVariant?.colors?.images[0]}`}
            alt={product.name}
            fill
            className="object-cover hover:scale-105 transition-all duration-300"
          />
        </div>
      </Link>
      {/* PRODUCT DETAIL */}
      <div className="flex flex-col gap-4 p-4">
        <h1 className="font-medium">{product.name}</h1>
        <p className="text-sm text-gray-500">{product.description}</p>
        {/* PRODUCT TYPES */}
        <div className="flex items-center gap-4 text-xs">
          {/* SIZES */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Size</span>
            <select
              name="size"
              id="size"
              className="ring ring-gray-300 rounded-md px-2 py-1"
              onChange={(e) => {
                setactiveSizeIndex(Number(e.target.value));
                setactiveColorIndex(0);
              }}
            >
              {productVariants.map((item, i) => (
                <option key={item.size?.code} value={i}>
                  {item.size?.name.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
          {/* COLORS */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Color</span>
            <div className="flex items-center gap-2">
              {productVariants[activeSizeIndex]?.colors.map((item, i) => (
                <div
                  className={`cursor-pointer border-1 ${
                    activeColorIndex === i
                      ? "border-gray-400"
                      : "border-gray-200"
                  } rounded-full p-[1.2px]`}
                  key={item.color?.name}
                  onClick={() => setactiveColorIndex(i)}
                  // onClick={() =>
                  //   handleProductType({ type: "color", value: item.color })
                  // }
                >
                  <div
                    className="w-[14px] h-[14px] rounded-full"
                    style={{ backgroundColor: item.color?.hex }}
                  />
                </div>
              ))}
              <span className="text-gray-500">
                {activeVariant?.colors.price + "  $  "}
              </span>
            </div>
          </div>
        </div>
        {/* PRICE AND ADD TO CART BUTTON */}
        <div className="flex items-center justify-between">
          {/* <p className="font-medium">${product.price.toFixed(2)}</p> */}
          <button
            onClick={() => handleAddToCart(activeVariant.colors)}
            className="ring-1 ring-gray-200 shadow-lg rounded-md px-2 py-1 text-sm cursor-pointer hover:text-white hover:bg-black transition-all duration-300 flex items-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
