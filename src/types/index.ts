export interface Product {
  id: string;
  title: string;
  handle: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: ProductImage[];
  variants: ProductVariant[];
  tags: string[];
  productType: string;
  featured: boolean;
  specifications?: Specification[];
}

export interface ProductImage {
  id: string;
  url: string;
  altText: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  options: VariantOption[];
}

export interface VariantOption {
  name: string;
  value: string;
}

export interface Specification {
  label: string;
  value: string;
}

export interface CartItem {
  id: string;
  variantId: string;
  title: string;
  variantTitle: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  total: number;
  itemCount: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category: 'installation' | 'detail' | 'video';
  location?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  content: string;
  rating: number;
}
