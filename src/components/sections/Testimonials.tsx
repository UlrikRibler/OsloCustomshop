"use client";

import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Erik Johansen",
    location: "Bergen, Norway",
    content:
      "The Santa Maria Elite has transformed our outdoor cooking. The Campagnolo crank is a work of art - smooth, precise, and built to last. Worth every krone.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Mitchell",
    location: "London, UK",
    content:
      "We had a custom grill made for our restaurant terrace. The craftsmanship is extraordinary. Our chefs love the precise temperature control.",
    rating: 5,
  },
  {
    id: 3,
    name: "Lars Andersen",
    location: "Oslo, Norway",
    content:
      "From the first consultation to delivery, Oslo Customshop exceeded expectations. The grill is not just equipment - it's a centerpiece.",
    rating: 5,
  },
];

export function Testimonials() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-[var(--background-secondary)]"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[var(--accent)] tracking-[0.3em] text-sm font-medium mb-4">
            TESTIMONIALS
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold">
            What Our Customers Say
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative bg-[var(--background)] p-8 md:p-12 rounded-lg border border-[var(--accent)]/10">
            <Quote className="absolute top-6 left-6 w-12 h-12 text-[var(--accent)]/20" />

            <div className="relative">
              {/* Stars */}
              <div className="flex gap-1 justify-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[var(--accent)] text-[var(--accent)]"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-lg md:text-xl text-center leading-relaxed mb-8 font-[family-name:var(--font-playfair)] italic">
                &ldquo;{testimonials[currentIndex].content}&rdquo;
              </p>

              {/* Author */}
              <div className="text-center">
                <p className="font-medium text-[var(--foreground)]">
                  {testimonials[currentIndex].name}
                </p>
                <p className="text-sm text-[var(--foreground-muted)]">
                  {testimonials[currentIndex].location}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="p-2 rounded-full border border-[var(--foreground-muted)]/20 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentIndex
                        ? "bg-[var(--accent)]"
                        : "bg-[var(--foreground-muted)]/30"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-2 rounded-full border border-[var(--foreground-muted)]/20 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
