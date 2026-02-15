"use client";

import { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";
import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const defaultVariant = product.variants[0];
    if (defaultVariant && defaultVariant.available) {
      addToCart({
        id: product.id,
        variantId: defaultVariant.id,
        title: product.title,
        variantTitle: defaultVariant.title,
        price: defaultVariant.price,
        quantity: 1,
        image: product.images[0]?.url || "",
      });
    }
  };

  return (
    <Link href={`/grills/${product.handle}`} className="group block">
      <div
        className={cn(
          "relative bg-[var(--background)] border border-[var(--background-secondary)] overflow-hidden transition-all duration-300 hover:border-[var(--accent)]/30",
          className
        )}
      >
        {/* Image Container */}
        <div className="relative aspect-[4/5] overflow-hidden bg-[var(--background-secondary)]">
          {/* Placeholder for product image */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 rounded-full bg-[var(--background)] flex items-center justify-center">
              <ShoppingBag className="w-12 h-12 text-[var(--foreground-muted)]" />
            </div>
          </div>

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent opacity-60" />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.featured && (
              <span className="px-3 py-1 bg-[var(--accent)] text-[var(--background)] text-xs font-medium tracking-wider">
                FEATURED
              </span>
            )}
            {product.compareAtPrice && (
              <span className="px-3 py-1 bg-[var(--fire)] text-white text-xs font-medium tracking-wider">
                SALE
              </span>
            )}
          </div>

          {/* Quick Add Button */}
          <button
            onClick={handleQuickAdd}
            className="absolute bottom-4 right-4 w-12 h-12 bg-[var(--accent)] text-[var(--background)] flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[var(--accent-hover)]"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-xs text-[var(--accent)] tracking-wider mb-2">
            {product.productType}
          </p>
          <h3 className="font-[family-name:var(--font-playfair)] text-lg font-medium mb-3 group-hover:text-[var(--accent)] transition-colors">
            {product.title}
          </h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg font-medium">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-[var(--foreground-muted)] line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
            <ArrowRight className="w-5 h-5 text-[var(--foreground-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </div>
    </Link>
  );
}
