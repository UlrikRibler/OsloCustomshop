"use client";

import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Flame, Award, Users, Globe } from "lucide-react";

const milestones = [
  {
    year: "2010",
    title: "The Beginning",
    description:
      "Oslo Customshop was founded in a small garage in Oslo with a simple mission: create the finest Santa Maria grills in the world.",
  },
  {
    year: "2014",
    title: "First Custom Build",
    description:
      "Completed our first fully custom grill for a Michelin-starred restaurant in Copenhagen, establishing our reputation for excellence.",
  },
  {
    year: "2018",
    title: "International Expansion",
    description:
      "Expanded beyond Norway, delivering custom grills to discerning customers across Europe and North America.",
  },
  {
    year: "2023",
    title: "Campagnolo Partnership",
    description:
      "Forged an exclusive partnership to use authentic vintage Campagnolo components in our flagship models.",
  },
];

const stats = [
  { icon: Flame, value: "500+", label: "Grills Crafted" },
  { icon: Award, value: "14", label: "Years of Excellence" },
  { icon: Users, value: "50+", label: "Countries Served" },
  { icon: Globe, value: "100%", label: "Norwegian Made" },
];

function TimelineItem({
  milestone,
  index,
}: {
  milestone: (typeof milestones)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`flex items-center gap-8 ${
        index % 2 === 0 ? "flex-row" : "flex-row-reverse"
      }`}
    >
      <div className="flex-1 text-right">
        {index % 2 === 0 && (
          <>
            <span className="text-[var(--accent)] text-4xl font-bold">
              {milestone.year}
            </span>
            <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold mt-2">
              {milestone.title}
            </h3>
            <p className="text-[var(--foreground-muted)] mt-2">
              {milestone.description}
            </p>
          </>
        )}
      </div>

      <div className="w-4 h-4 bg-[var(--accent)] rounded-full relative">
        <div className="absolute inset-0 bg-[var(--accent)] rounded-full animate-ping opacity-75" />
      </div>

      <div className="flex-1">
        {index % 2 !== 0 && (
          <>
            <span className="text-[var(--accent)] text-4xl font-bold">
              {milestone.year}
            </span>
            <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold mt-2">
              {milestone.title}
            </h3>
            <p className="text-[var(--foreground-muted)] mt-2">
              {milestone.description}
            </p>
          </>
        )}
      </div>
    </motion.div>
  );
}

export default function StoryPage() {
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  return (
    <div className="pt-32 pb-24 bg-[var(--background)] min-h-screen">
      {/* Hero */}
      <Container>
        <motion.div
          ref={heroRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <p className="text-[var(--accent)] tracking-[0.3em] text-sm font-medium mb-4">
            OUR HERITAGE
          </p>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl font-bold mb-6">
            Our Story
          </h1>
          <p className="text-[var(--foreground-muted)] max-w-3xl mx-auto text-lg leading-relaxed">
            For over a decade, Oslo Customshop has been at the forefront of
            outdoor cooking excellence. Born from a passion for fire and
            craftsmanship, we&apos;ve redefined what a grill can be.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="w-8 h-8 text-[var(--accent)] mx-auto mb-4" />
              <div className="text-3xl md:text-4xl font-bold text-[var(--accent)]">
                {stat.value}
              </div>
              <div className="text-[var(--foreground-muted)] text-sm mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto mb-24">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-center mb-16">
            Our Journey
          </h2>
          <div className="space-y-16 relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[var(--accent)]/20 -translate-x-1/2 hidden md:block" />

            {milestones.map((milestone, index) => (
              <TimelineItem key={milestone.year} milestone={milestone} index={index} />
            ))}
          </div>
        </div>

        {/* Craftsmanship Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[var(--background-secondary)] p-8 md:p-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[var(--accent)] tracking-[0.3em] text-sm font-medium mb-4">
                CRAFTSMANSHIP
              </p>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold mb-6">
                Built to Last Generations
              </h2>
              <p className="text-[var(--foreground-muted)] leading-relaxed mb-6">
                Every Oslo Customshop grill begins with a single piece of premium
                stainless steel. Our master craftsmen spend weeks shaping,
                welding, and finishing each component by hand.
              </p>
              <p className="text-[var(--foreground-muted)] leading-relaxed">
                The iconic Campagnolo crank elevators are sourced from vintage
                bicycle components, each one carefully restored and integrated
                into our designs. This marriage of cycling heritage and culinary
                artistry defines who we are.
              </p>
            </div>
            <div className="aspect-square bg-[var(--background)] rounded-lg" />
          </div>
        </motion.div>
      </Container>
    </div>
  );
}
