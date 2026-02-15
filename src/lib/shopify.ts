import { Product, Cart, CartItem } from "@/types";

// Mock data for demo purposes
// In production, replace with actual Shopify Storefront API calls

const mockProducts: Product[] = [
  {
    id: "gid://shopify/Product/1",
    title: "Santa Maria Elite",
    handle: "santa-maria-elite",
    description: "Our flagship Santa Maria grill featuring vintage Campagnolo crank elevators. Handcrafted from premium stainless steel with a burnished bronze finish.",
    price: 4999,
    compareAtPrice: 5499,
    images: [
      { id: "1", url: "/images/grill-1.jpg", altText: "Santa Maria Elite Grill" },
      { id: "2", url: "/images/grill-2.jpg", altText: "Santa Maria Elite Side View" },
    ],
    variants: [
      { id: "gid://shopify/ProductVariant/1", title: "Standard", price: 4999, available: true, options: [{ name: "Size", value: "Standard" }] },
      { id: "gid://shopify/ProductVariant/2", title: "Large", price: 5999, available: true, options: [{ name: "Size", value: "Large" }] },
    ],
    tags: ["featured", "santa-maria", "premium"],
    productType: "Santa Maria Series",
    featured: true,
    specifications: [
      { label: "Cooking Surface", value: "24 x 36 inches" },
      { label: "Material", value: "304 Stainless Steel" },
      { label: "Weight", value: "285 lbs" },
      { label: "Crank", value: "Vintage Campagnolo" },
    ],
  },
  {
    id: "gid://shopify/Product/2",
    title: "Santa Maria Pro",
    handle: "santa-maria-pro",
    description: "Professional-grade Santa Maria grill designed for restaurants and serious outdoor chefs. Maximum heat retention and precise temperature control.",
    price: 6999,
    images: [
      { id: "3", url: "/images/grill-3.jpg", altText: "Santa Maria Pro Grill" },
    ],
    variants: [
      { id: "gid://shopify/ProductVariant/3", title: "Standard", price: 6999, available: true, options: [{ name: "Size", value: "Standard" }] },
    ],
    tags: ["professional", "santa-maria"],
    productType: "Santa Maria Series",
    featured: true,
    specifications: [
      { label: "Cooking Surface", value: "30 x 42 inches" },
      { label: "Material", value: "316 Marine Grade Stainless" },
      { label: "Weight", value: "385 lbs" },
      { label: "Crank", value: "Custom Bronze Campagnolo" },
    ],
  },
  {
    id: "gid://shopify/Product/3",
    title: "Santa Maria Compact",
    handle: "santa-maria-compact",
    description: "The perfect Santa Maria grill for smaller spaces. All the quality and craftsmanship in a compact footprint.",
    price: 3499,
    images: [
      { id: "4", url: "/images/grill-4.jpg", altText: "Santa Maria Compact Grill" },
    ],
    variants: [
      { id: "gid://shopify/ProductVariant/4", title: "Standard", price: 3499, available: true, options: [{ name: "Size", value: "Standard" }] },
    ],
    tags: ["compact", "santa-maria"],
    productType: "Santa Maria Series",
    featured: false,
    specifications: [
      { label: "Cooking Surface", value: "18 x 24 inches" },
      { label: "Material", value: "304 Stainless Steel" },
      { label: "Weight", value: "185 lbs" },
      { label: "Crank", value: "Vintage Campagnolo" },
    ],
  },
  {
    id: "gid://shopify/Product/4",
    title: "Grill Cover - Premium",
    handle: "grill-cover-premium",
    description: "Heavy-duty weatherproof cover designed specifically for our Santa Maria grills. Protects against all elements.",
    price: 299,
    images: [
      { id: "5", url: "/images/cover.jpg", altText: "Premium Grill Cover" },
    ],
    variants: [
      { id: "gid://shopify/ProductVariant/5", title: "Elite/Compact", price: 299, available: true, options: [{ name: "Size", value: "Elite/Compact" }] },
      { id: "gid://shopify/ProductVariant/6", title: "Pro", price: 349, available: true, options: [{ name: "Size", value: "Pro" }] },
    ],
    tags: ["accessory"],
    productType: "Accessories",
    featured: false,
  },
  {
    id: "gid://shopify/Product/5",
    title: "Campagnolo Crank Set",
    handle: "campagnolo-crank-set",
    description: "Authentic vintage Campagnolo crank set for restoration or custom builds. Each piece is inspected and refurbished.",
    price: 899,
    images: [
      { id: "6", url: "/images/crank.jpg", altText: "Campagnolo Crank Set" },
    ],
    variants: [
      { id: "gid://shopify/ProductVariant/7", title: "Standard", price: 899, available: true, options: [{ name: "Type", value: "Standard" }] },
    ],
    tags: ["spare-parts", "campagnolo"],
    productType: "Spare Parts",
    featured: false,
  },
];

export async function getProducts(): Promise<Product[]> {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockProducts), 300);
  });
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  const product = mockProducts.find((p) => p.handle === handle);
  return product || null;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return mockProducts.filter((p) => p.featured);
}

export async function getProductsByType(type: string): Promise<Product[]> {
  return mockProducts.filter((p) => p.productType.toLowerCase().includes(type.toLowerCase()));
}

// Cart functionality (using localStorage for demo)
const CART_KEY = "oslo-customshop-cart";

export function getCart(): Cart {
  if (typeof window === "undefined") {
    return { id: "", items: [], subtotal: 0, total: 0, itemCount: 0 };
  }
  const cart = localStorage.getItem(CART_KEY);
  if (cart) {
    return JSON.parse(cart);
  }
  return { id: "", items: [], subtotal: 0, total: 0, itemCount: 0 };
}

export function addToCart(item: CartItem): Cart {
  const cart = getCart();
  const existingItem = cart.items.find((i) => i.variantId === item.variantId);
  
  if (existingItem) {
    existingItem.quantity += item.quantity;
  } else {
    cart.items.push(item);
  }
  
  updateCartTotals(cart);
  saveCart(cart);
  return cart;
}

export function removeFromCart(variantId: string): Cart {
  const cart = getCart();
  cart.items = cart.items.filter((i) => i.variantId !== variantId);
  updateCartTotals(cart);
  saveCart(cart);
  return cart;
}

export function updateCartItemQuantity(variantId: string, quantity: number): Cart {
  const cart = getCart();
  const item = cart.items.find((i) => i.variantId === variantId);
  
  if (item) {
    if (quantity <= 0) {
      return removeFromCart(variantId);
    }
    item.quantity = quantity;
  }
  
  updateCartTotals(cart);
  saveCart(cart);
  return cart;
}

function updateCartTotals(cart: Cart): void {
  cart.itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  cart.subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cart.total = cart.subtotal;
}

function saveCart(cart: Cart): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }
}

export function clearCart(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(CART_KEY);
  }
}
