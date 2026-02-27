import { getProducts, getProductsByCategory } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import Pagination from "@/components/Pagination";

interface ProductListProps {
  category?: string;
  sort?: string;
  order?: "asc" | "desc";
  page?: number;
  limit?: number;
}

export default async function ProductList({
  category,
  sort,
  order,
  page = 1,
  limit = 12,
}: ProductListProps) {
  const skip = (page - 1) * limit;

  const data =
    category && category !== "all"
      ? await getProductsByCategory(category, {
          sortBy: sort,
          order,
          limit,
          skip,
        })
      : await getProducts({ sortBy: sort, order, limit, skip });

  if (!data.products.length) {
    return (
      <div className="flex h-64 items-center justify-center rounded-3xl bg-zinc-900">
        <p className="text-zinc-400">
          No products found matching your criteria.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            priority={index < 4}
          />
        ))}
      </div>
      <Pagination total={data.total} limit={limit} currentPage={page} />
    </>
  );
}
