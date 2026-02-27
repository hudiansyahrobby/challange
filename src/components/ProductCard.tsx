import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";

import { cn, formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({
  product,
  priority = false,
}: ProductCardProps) {
  return (
    <Link
      href={`/product/${product.id}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-zinc-800">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          {...(priority ? { fetchPriority: "high", loading: "eager" } : {})}
        />
        <div className="absolute top-3 right-3 rounded-full bg-black/80 px-2 py-1 text-xs font-bold text-zinc-100 shadow-sm backdrop-blur-sm">
          {formatPrice(product.price)}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400">
            {product.category}
          </span>
          {product.stock <= 5 && (
            <span className="text-[10px] font-bold text-red-500">
              Low Stock
            </span>
          )}
        </div>
        <h2 className="mb-1 text-base font-semibold leading-tight text-white group-hover:text-blue-400">
          {product.title}
        </h2>
        <p className="line-clamp-2 text-sm text-zinc-400">
          {product.description}
        </p>
      </div>
    </Link>
  );
}
