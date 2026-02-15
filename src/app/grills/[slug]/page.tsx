import { getProducts } from "@/lib/shopify";
import { ProductPageClient } from "./ProductPageClient";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({
    slug: product.handle,
  }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  return <ProductPageClient slug={params.slug} />;
}
