import { Suspense } from "react";
import { getCategories } from "@/lib/api";
import ProductList from "@/components/ProductList";
import FilterBar from "@/components/FilterBar";
import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";

interface HomeProps {
  searchParams: Promise<{
    category?: string;
    sort?: string;
    order?: "asc" | "desc";
    page?: string;
  }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const { category, sort, order, page } = await searchParams;
  const categories = await getCategories();
  const currentPage = page ? parseInt(page) : 1;

  return (
    <main className="min-h-screen bg-black px-6 py-12 transition-colors duration-300 lg:px-12 xl:px-24">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12">
          <h1 className="mb-4 text-5xl font-extrabold tracking-tight text-white">
            Product Store
          </h1>
          <p className="max-w-2xl text-lg text-zinc-400">
            Explore our collection of premium products
          </p>
        </header>

        <FilterBar categories={categories} />

        <Suspense fallback={<ProductGridSkeleton />}>
          <ProductList
            category={category}
            sort={sort}
            order={order}
            page={currentPage}
          />
        </Suspense>
      </div>
    </main>
  );
}
