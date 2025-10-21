import ProductInteraction from "@/components/ProductInteraction";
import { GroupedVariant, ProductType } from "@/types";
import { productsAPi } from "@/utilis/api";
import Image from "next/image";

export const generateMetadata = async ({
  params,
}: {
  params: { id: string };
}) => {
  const { data: product } = await productsAPi.getProductDetials(params.id);
  return {
    title: product.name,
    describe: product.description,
  };
};

function groupProductVariants(product: ProductType): GroupedVariant[] {
  const grouped: Record<string, GroupedVariant> = {};

  product.variants.forEach((variant) => {
    const sizeKey = variant.size?.code || variant.size?.name;
    const variantImages = variant.images.map((img) => img.file_path);

    // create a new group for this size if it doesn't exist
    if (!grouped[sizeKey]) {
      grouped[sizeKey] = {
        size: variant.size,
        colors: [],
      };
    }

    // add this variant’s color info to its size group
    grouped[sizeKey].colors.push({
      color: variant.color,
      images: variantImages,
      price: variant.price,
      stock: variant.stock,
    });
  });

  return Object.values(grouped);
}
const ProductPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ color: string; size: string }>;
}) => {
  const { size, color } = await searchParams;
  const { id } = await params;
  const { data: product } = await productsAPi.getProductDetials(id);
  const groupedVariants = groupProductVariants(product);
  const selectedSize = size || (groupedVariants[0].size.name as string);
  const selectedColor =
    color || (groupedVariants[0].colors[0].color.name as string);
  // 1️⃣ Find the active size group
  const activeSizeGroup = groupedVariants.find(
    (g) => g.size.code === selectedSize || g.size.name === selectedSize
  );

  // 3️⃣ Find the active color
  const activeColors = activeSizeGroup?.colors.find(
    (c) => c.color.hex === selectedColor || c.color.name === selectedColor
  );

  console.log(groupedVariants);
  console.log(activeSizeGroup);
  console.log(activeColors);
  return (
    <div className="flex flex-col gap-4 lg:flex-row md:gap-12 mt-12">
      {/* IMAGE */}
      <div className="w-full lg:w-5/12 relative aspect-[2/3]">
        <Image
          src={
            `http://127.0.0.1:8000/storage/${activeColors?.images[0]}` ||
            "/public/products/1g.png"
          }
          alt={product.name}
          fill
          className="object-contain rounded-md"
        />
      </div>
      {/* DETAILS */}
      <div className="w-full lg:w-7/12 flex flex-col gap-4">
        <h1 className="text-2xl font-medium">{product.name}</h1>
        <p className="text-gray-500">{product.description}</p>
        <h2 className="text-2xl font-semibold">
          ${Number(activeColors?.price).toFixed(2)}
        </h2>
        {activeSizeGroup && activeColors && (
          <ProductInteraction
            product={product}
            groupedVariants={groupedVariants}
            activeSizeGroup={activeSizeGroup}
            activeColors={activeColors}
          />
        )}
        {/* CARD INFO */}
        <div className="flex items-center gap-2 mt-4">
          <Image
            src="/klarna.png"
            alt="klarna"
            width={50}
            height={25}
            className="rounded-md"
          />
          <Image
            src="/cards.png"
            alt="cards"
            width={50}
            height={25}
            className="rounded-md"
          />
          <Image
            src="/stripe.png"
            alt="stripe"
            width={50}
            height={25}
            className="rounded-md"
          />
        </div>
        <p className="text-gray-500 text-xs">
          By clicking Pay Now, you agree to our{" "}
          <span className="underline hover:text-black">Terms & Conditions</span>{" "}
          and <span className="underline hover:text-black">Privacy Policy</span>
          . You authorize us to charge your selected payment method for the
          total amount shown. All sales are subject to our return and{" "}
          <span className="underline hover:text-black">Refund Policies</span>.
        </p>
      </div>
    </div>
  );
};

export default ProductPage;
