"use client";

import {
  GroupedVariant,
  ProductsType,
  ProductType,
  VariantColor,
  VariantSize,
} from "@/types";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

const ProductInteraction = ({
  product,
  groupedVariants,
  activeSizeGroup,
  activeColors,
}: {
  product: ProductsType;
  groupedVariants: GroupedVariant[];
  activeSizeGroup: {
    size: VariantSize;
    colors: {
      color: VariantColor;
      images: string[];
      price: string | number;
      stock: string | number;
    }[];
  };
  activeColors: {
    color: VariantColor;
    images: string[];
    price: string | number;
    stock: string | number;
  };
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [quantity, setQuantity] = useState(1);

  const handleTypeChange = (type: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (type == "size") {
      const varaint = groupedVariants.find(
        (variant) => variant.size.name == value
      );
      console.log("das");

      params.set(type, value);
      params.set("color", varaint?.colors[0].color.name as string);
    } else {
      params.set(type, value);
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleQuantityChange = (type: "increment" | "decrement") => {
    if (type === "increment") {
      setQuantity((prev) => prev + 1);
    } else {
      if (quantity > 1) {
        setQuantity((prev) => prev - 1);
      }
    }
  };

  const handleAddToCart = () => {
    // addToCart({
    //   ...product,
    //   quantity,
    //   activeSizeGroup,
    //   activeColors,
    // });
    toast.success("Product added to cart");
  };
  return (
    <div className="flex flex-col gap-4 mt-4">
      {/* SIZE */}
      <div className="flex flex-col gap-2 text-xs">
        <span className="text-gray-500">Size</span>
        <div className="flex items-center gap-2">
          {groupedVariants.map((varaint) => (
            <div
              className={`cursor-pointer border-1 p-[2px] ${
                activeSizeGroup.size.name === varaint.size.name
                  ? "border-gray-600"
                  : "border-gray-300"
              }`}
              key={varaint.size.name}
              onClick={() => handleTypeChange("size", varaint.size.name)}
            >
              <div
                className={`w-6 h-6 text-center flex items-center justify-center ${
                  activeSizeGroup.size.name === varaint.size.name
                    ? "bg-black text-white"
                    : "bg-white text-black"
                }`}
              >
                {varaint.size.name.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* COLOR */}
      <div className="flex flex-col gap-2 text-sm">
        <span className="text-gray-500">Color</span>
        <div className="flex items-center gap-2">
          {activeSizeGroup.colors.map((item: any) => (
            <div
              className={`cursor-pointer border-1 p-[2px] ${
                activeColors.color?.name === item.color.name
                  ? "border-gray-300"
                  : "border-white"
              }`}
              key={item.color.name}
              onClick={() => handleTypeChange("color", item.color.name)}
            >
              <div
                className={`w-6 h-6`}
                style={{ backgroundColor: item.color.hex }}
              />
            </div>
          ))}
        </div>
      </div>
      {/* QUANTITY */}
      <div className="flex flex-col gap-2 text-sm">
        <span className="text-gray-500">Quantity</span>
        <div className="flex items-center gap-2">
          <button
            className="cursor-pointer border-1 border-gray-300 p-1"
            onClick={() => handleQuantityChange("decrement")}
          >
            <Minus className="w-4 h-4" />
          </button>
          <span>{quantity}</span>
          <button
            className="cursor-pointer border-1 border-gray-300 p-1"
            onClick={() => handleQuantityChange("increment")}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
      {/* BUTTONS */}
      <button
        onClick={handleAddToCart}
        className="bg-gray-800 text-white px-4 py-2 rounded-md shadow-lg flex items-center justify-center gap-2 cursor-pointer text-sm font-medium"
      >
        <Plus className="w-4 h-4" />
        Add to Cart
      </button>
      <button className="ring-1 ring-gray-400 shadow-lg text-gray-800 px-4 py-2 rounded-md flex items-center justify-center cursor-pointer gap-2 text-sm font-medium">
        <ShoppingCart className="w-4 h-4" />
        Buy this Item
      </button>
    </div>
  );
};

export default ProductInteraction;
