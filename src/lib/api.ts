import { Category, Product, ProductsResponse } from "@/types/product";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://dummyjson.com";

export async function getProducts(params?: {
  limit?: number;
  skip?: number;
  sortBy?: string;
  order?: "asc" | "desc";
}): Promise<ProductsResponse> {
  const queryParams = new URLSearchParams();
  if (params?.limit) queryParams.set("limit", params.limit.toString());
  if (params?.skip) queryParams.set("skip", params.skip.toString());
  if (params?.sortBy) queryParams.set("sortBy", params.sortBy);
  if (params?.order) queryParams.set("order", params.order);

  const res = await fetch(`${BASE_URL}/products?${queryParams.toString()}`);

  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function getProductsByCategory(
  category: string,
  params?: {
    limit?: number;
    skip?: number;
    sortBy?: string;
    order?: "asc" | "desc";
  },
): Promise<ProductsResponse> {
  const queryParams = new URLSearchParams();
  if (params?.limit) queryParams.set("limit", params.limit.toString());
  if (params?.skip) queryParams.set("skip", params.skip.toString());
  if (params?.sortBy) queryParams.set("sortBy", params.sortBy);
  if (params?.order) queryParams.set("order", params.order);

  const res = await fetch(
    `${BASE_URL}/products/category/${category}?${queryParams.toString()}`,
  );

  if (!res.ok)
    throw new Error(`Failed to fetch products for category: ${category}`);
  return res.json();
}

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${BASE_URL}/products/categories`, {
    next: { revalidate: 86400 }, // Cache for 24 hours
  });

  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}

export async function getProductById(id: string): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`);

  if (!res.ok) throw new Error(`Failed to fetch product with id: ${id}`);
  return res.json();
}
