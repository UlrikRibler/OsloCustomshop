"use client";

import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Flame, Gem, Mountain } from "lucide-react";

const features = [
  {
    icon: Flame,
    title: "PREMIUM GRILLS",
    description:
      "High-end custom metal quality premium grills. Warm bronze and stainless steel construction built to last generations.",
  },
  {
    icon: Gem,
    title: "BESPOKE DESIGNS",
    description:
      "Bespoke designs in all appearances and every setting to personalize your professional outdoor kitchen experience.",
  },
  {
    icon: Mountain,
    title: "NORWEGIAN HERITAGE",
    description:
      "Norwegian heritage is core to our identity. Authentic materials, traditional craftsmanship, and timeless design.",
  },
];

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="text-center group"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-[var(--background-secondary)] border border-[var(--accent)]/20 group-hover:border-[var(--accent)] transition-colors">
        <feature.icon className="w-8 h-8 text-[var(--accent)]" />
      </div>
      <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold tracking-wider mb-4">
        {feature.title}
      </h3>
      <p className="text-[var(--foreground-muted)] leading-relaxed max-w-sm mx-auto">
        {feature.description}
      </p>
    </motion.div>
  );
}

export function Features() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-24 bg-[var(--background)]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[var(--accent)] tracking-[0.3em] text-sm font-medium mb-4">
            WHY CHOOSE US
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold">
            The Oslo Difference
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
