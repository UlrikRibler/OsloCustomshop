"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin } from "lucide-react";

const categories = [
  { value: "all", label: "All" },
  { value: "installation", label: "Installations" },
  { value: "detail", label: "Details" },
  { value: "video", label: "Videos" },
];

const galleryItems = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    title: "Villa Installation - Oslo",
    category: "installation",
    location: "Oslo, Norway",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
    title: "Campagnolo Crank Detail",
    category: "detail",
    location: "Workshop",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&q=80",
    title: "Restaurant Terrace - Copenhagen",
    category: "installation",
    location: "Copenhagen, Denmark",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    title: "The Perfect Sear",
    category: "detail",
    location: "Demo Kitchen",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
    title: "Mountain Retreat - Lofoten",
    category: "installation",
    location: "Lofoten, Norway",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    title: "Welding Process",
    category: "detail",
    location: "Workshop",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=800&q=80",
    title: "Beach House - Malibu",
    category: "installation",
    location: "California, USA",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
    title: "Grill Marks Mastery",
    category: "detail",
    location: "Demo Kitchen",
  },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems =
    selectedCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="pt-32 pb-24 bg-[var(--background)] min-h-screen">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-[var(--accent)] tracking-[0.3em] text-sm font-medium mb-4">
            INSPIRATION
          </p>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl font-bold mb-6">
            Gallery
          </h1>
          <p className="text-[var(--foreground-muted)] max-w-2xl mx-auto">
            Explore our portfolio of installations, craftsmanship details, and
            culinary creations.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-6 py-2 text-sm tracking-wider transition-all ${
                selectedCategory === category.value
                  ? "bg-[var(--accent)] text-[var(--background)]"
                  : "bg-[var(--background-secondary)] text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <motion.div layout className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setSelectedImage(item)}
                className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-lg"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-medium text-white">{item.title}</h3>
                  <div className="flex items-center gap-1 text-white/70 text-sm mt-1">
                    <MapPin className="w-3 h-3" />
                    {item.location}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-2 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full"
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              <div className="mt-4 text-center">
                <h3 className="font-[family-name:var(--font-playfair)] text-xl text-white">
                  {selectedImage.title}
                </h3>
                <div className="flex items-center justify-center gap-1 text-white/70 mt-1">
                  <MapPin className="w-4 h-4" />
                  {selectedImage.location}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
