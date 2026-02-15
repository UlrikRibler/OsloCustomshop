import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <FeaturedProducts />
      <GalleryPreview />
      <Testimonials />
    </>
  );
}
