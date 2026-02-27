import { getProductById } from "@/lib/api";
import ImageCarousel from "@/components/ImageCarousel";
import Link from "next/link";
import { Metadata } from "next";
import { cn, formatPrice } from "@/lib/utils";
import { ChevronLeft, Star } from "lucide-react";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);

  return {
    title: `${product.title} | E-Store`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  const isAvailable = product.stock > 0;
  return (
    <main className="min-h-screen bg-black px-6 py-12 transition-colors duration-300 lg:px-12 xl:px-24">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <ImageCarousel images={product.images} />

          <div className="flex flex-col">
            <div className="mb-6 flex items-center gap-3">
              <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs font-bold uppercase tracking-widest text-zinc-400">
                {product.brand}
              </span>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest",
                  isAvailable
                    ? "bg-green-900/30 text-green-400"
                    : "bg-red-900/30 text-red-400",
                )}
              >
                {isAvailable ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white lg:text-5xl">
              {product.title}
            </h1>

            <div className="mb-8 flex items-center gap-4">
              <span className="text-3xl font-bold text-white">
                {formatPrice(product.price)}
              </span>
            </div>

            <div className="mb-10 text-lg leading-relaxed text-zinc-400">
              {product.description}
            </div>

            <div className="mb-12 grid grid-cols-2 gap-6 rounded-3xl border border-zinc-800 p-8">
              <div>
                <span className="mb-1 block text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  Rating
                </span>
                <div className="flex items-center gap-1">
                  <span className="text-lg font-bold text-white">
                    {product.rating}
                  </span>
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                </div>
              </div>
              <div>
                <span className="mb-1 block text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  Category
                </span>
                <span className="text-lg font-bold capitalize text-white">
                  {product.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
