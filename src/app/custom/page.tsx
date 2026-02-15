"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Check, ArrowRight, MessageSquare, Palette, Hammer, Truck } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Consultation",
    description: "We begin with understanding your vision, space, and requirements.",
  },
  {
    icon: Palette,
    title: "Design",
    description: "Our designers create detailed plans and 3D renderings of your custom grill.",
  },
  {
    icon: Hammer,
    title: "Craftsmanship",
    description: "Master craftsmen bring your design to life using premium materials.",
  },
  {
    icon: Truck,
    title: "Delivery",
    description: "White-glove delivery and professional installation included.",
  },
];

export default function CustomPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    budget: "",
    timeline: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 bg-[var(--background)] min-h-screen">
      {/* Hero */}
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[var(--accent)] tracking-[0.3em] text-sm font-medium mb-4">
            BESPOKE CREATIONS
          </p>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl font-bold mb-6">
            Custom Orders
          </h1>
          <p className="text-[var(--foreground-muted)] max-w-2xl mx-auto text-lg">
            Your vision, our craftsmanship. Create a one-of-a-kind grill tailored
            to your exact specifications and outdoor space.
          </p>
        </motion.div>
      </Container>

      {/* Process Steps */}
      <div className="bg-[var(--background-secondary)] py-24 mb-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {steps.map((step, index) => (
              <div key={step.title} className="text-center group">
                <div className="relative inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-[var(--background)] border border-[var(--accent)]/20 group-hover:border-[var(--accent)] transition-colors">
                  <step.icon className="w-7 h-7 text-[var(--accent)]" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-[var(--accent)] text-[var(--background)] text-xs font-bold rounded-full flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-lg font-medium mb-3">
                  {step.title}
                </h3>
                <p className="text-[var(--foreground-muted)] text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </motion.div>
        </Container>
      </div>

      {/* Form Section */}
      <Container>
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-[var(--background-secondary)] p-8 md:p-12"
          >
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[var(--accent)] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 text-[var(--background)]" />
                </div>
                <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-4">
                  Request Received
                </h2>
                <p className="text-[var(--foreground-muted)] mb-8">
                  Thank you for your interest. Our team will review your request
                  and get back to you within 24 hours.
                </p>
                <Button onClick={() => setSubmitted(false)} variant="outline">
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <>
                <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-2">
                  Start Your Custom Project
                </h2>
                <p className="text-[var(--foreground-muted)] mb-8">
                  Tell us about your vision and we&apos;ll bring it to life.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full bg-[var(--background)] border border-[var(--background)] px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full bg-[var(--background)] border border-[var(--background)] px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full bg-[var(--background)] border border-[var(--background)] px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Budget Range
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) =>
                          setFormData({ ...formData, budget: e.target.value })
                        }
                        className="w-full bg-[var(--background)] border border-[var(--background)] px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                      >
                        <option value="">Select budget range</option>
                        <option value="3000-5000">$3,000 - $5,000</option>
                        <option value="5000-10000">$5,000 - $10,000</option>
                        <option value="10000-20000">$10,000 - $20,000</option>
                        <option value="20000+">$20,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Project Timeline
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={(e) =>
                        setFormData({ ...formData, timeline: e.target.value })
                      }
                      className="w-full bg-[var(--background)] border border-[var(--background)] px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    >
                      <option value="">Select timeline</option>
                      <option value="1-2months">1-2 months</option>
                      <option value="3-6months">3-6 months</option>
                      <option value="6-12months">6-12 months</option>
                      <option value="flexible">Flexible</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Tell us about your project *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Describe your vision, dimensions, materials, and any specific requirements..."
                      className="w-full bg-[var(--background)] border border-[var(--background)] px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Submit Request
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>

                  <p className="text-sm text-[var(--foreground-muted)] text-center">
                    We respect your privacy. Your information will never be shared.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
