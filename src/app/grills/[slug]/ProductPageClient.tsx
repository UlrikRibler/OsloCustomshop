"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Product } from "@/types";
import { getProductByHandle } from "@/lib/shopify";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/components/cart/CartProvider";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Check,
  Truck,
  Shield,
  ArrowLeft,
  Star,
} from "lucide-react";
import Link from "next/link";

interface ProductPageClientProps {
  slug: string;
}

export function ProductPageClient({ slug }: ProductPageClientProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    async function loadProduct() {
      const data = await getProductByHandle(slug);
      setProduct(data);
      if (data && data.variants.length > 0) {
        setSelectedVariant(data.variants[0].id);
      }
      setLoading(false);
    }
    loadProduct();
  }, [slug]);

  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;

    const variant = product.variants.find((v) => v.id === selectedVariant);
    if (!variant) return;

    addToCart({
      id: product.id,
      variantId: variant.id,
      title: product.title,
      variantTitle: variant.title,
      price: variant.price,
      quantity: quantity,
      image: product.images[0]?.url || "",
    });

    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) {
    return (
      <div className="pt-32 pb-24 min-h-screen">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="aspect-square bg-[var(--background-secondary)] animate-pulse" />
            <div className="space-y-4">
              <div className="h-8 bg-[var(--background-secondary)] animate-pulse w-3/4" />
              <div className="h-4 bg-[var(--background-secondary)] animate-pulse w-1/4" />
              <div className="h-32 bg-[var(--background-secondary)] animate-pulse" />
            </div>
          </div>
        </Container>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
        <Container className="text-center">
          <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-bold mb-4">
            Product Not Found
          </h1>
          <p className="text-[var(--foreground-muted)] mb-8">
            The product you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button href="/grills">Back to Grills</Button>
        </Container>
      </div>
    );
  }

  const currentVariant = product.variants.find((v) => v.id === selectedVariant);

  return (
    <div className="pt-32 pb-24 bg-[var(--background)] min-h-screen">
      <Container>
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            href="/grills"
            className="inline-flex items-center gap-2 text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Grills
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="aspect-square bg-[var(--background-secondary)] relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <ShoppingBag className="w-24 h-24 text-[var(--foreground-muted)]" />
              </div>
              {product.featured && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-[var(--accent)] text-[var(--background)] text-xs font-medium tracking-wider">
                  FEATURED
                </span>
              )}
            </div>
            {/* Thumbnail Grid */}
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-[var(--background-secondary)] cursor-pointer hover:border-[var(--accent)] border border-transparent transition-colors"
                />
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Header */}
            <div>
              <p className="text-[var(--accent)] tracking-wider text-sm mb-2">
                {product.productType}
              </p>
              <h1 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold mb-4">
                {product.title}
              </h1>
              <div className="flex items-center gap-4">
                <span className="text-3xl font-medium">
                  {formatPrice(currentVariant?.price || product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-lg text-[var(--foreground-muted)] line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[var(--accent)] text-[var(--accent)]"
                  />
                ))}
              </div>
              <span className="text-[var(--foreground-muted)] text-sm">
                (12 reviews)
              </span>
            </div>

            {/* Description */}
            <p className="text-[var(--foreground-muted)] leading-relaxed">
              {product.description}
            </p>

            {/* Variant Selector */}
            {product.variants.length > 1 && (
              <div>
                <label className="block text-sm font-medium mb-3">
                  Select Size
                </label>
                <div className="flex flex-wrap gap-3">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant.id)}
                      className={`px-4 py-2 border transition-all ${
                        selectedVariant === variant.id
                          ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                          : "border-[var(--background-secondary)] hover:border-[var(--accent)]"
                      }`}
                    >
                      {variant.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium mb-3">Quantity</label>
              <div className="flex items-center border border-[var(--background-secondary)] w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-[var(--background-secondary)] transition-colors"
                >
                  -
                </button>
                <span className="px-4 py-2 min-w-[3rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-[var(--background-secondary)] transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4">
              <Button
                onClick={handleAddToCart}
                className="flex-1"
                size="lg"
                variant={addedToCart ? "secondary" : "primary"}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-5 h-5 mr-2" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5 mr-2" />
                    Add to Cart
                  </>
                )}
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-[var(--background-secondary)]">
              <div className="flex items-center gap-3 text-sm text-[var(--foreground-muted)]">
                <Truck className="w-5 h-5 text-[var(--accent)]" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[var(--foreground-muted)]">
                <Shield className="w-5 h-5 text-[var(--accent)]" />
                <span>10 Year Warranty</span>
              </div>
            </div>

            {/* Specifications */}
            {product.specifications && product.specifications.length > 0 && (
              <div className="pt-6 border-t border-[var(--background-secondary)]">
                <h3 className="font-[family-name:var(--font-playfair)] text-lg font-medium mb-4">
                  Specifications
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {product.specifications.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-sm text-[var(--foreground-muted)]">
                        {spec.label}
                      </dt>
                      <dd className="font-medium">{spec.value}</dd>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
