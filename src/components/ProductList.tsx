import ProductCard from "./ProductCard";
import Link from "next/link";
import Filter from "./Filter";

import { categoriesAPi, productsAPi } from "../utilis/api";
import Categories from "./Categories";

const ProductList = async ({
  category,
  params,
}: {
  category: string;
  params: "homepage" | "products";
}) => {
  const { data: categories } = await categoriesAPi.getCategories();
  const { data: products } = await productsAPi.getProducts({
    category,
  });
  return (
    <div className="w-full">
      <Categories categories={categories} />
      {params === "products" && <Filter />}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12">
        {products?.data.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Link
        href={category ? `/products/?category=${category}` : "/products"}
        className="flex justify-end mt-4 underline text-sm text-gray-500"
      >
        View all products
      </Link>
    </div>
  );
};

export default ProductList;
