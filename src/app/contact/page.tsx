"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Check, ArrowRight } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Our Showroom",
    details: ["Storgata 45", "0182 Oslo, Norway"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+47 123 45 678", "Mon-Fri 9am-6pm CET"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["hello@oslocustomshop.no", "support@oslocustomshop.no"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon-Fri: 9am - 6pm", "Sat: 10am - 4pm"],
  },
];

const faqs = [
  {
    question: "What is the lead time for custom orders?",
    answer:
      "Custom orders typically take 8-12 weeks from design approval to delivery. Complex projects may require additional time.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Yes, we ship worldwide. International shipping costs and delivery times vary by location. Contact us for a quote.",
  },
  {
    question: "What warranty do you provide?",
    answer:
      "All our grills come with a 10-year structural warranty and lifetime support. Campagnolo components carry their own warranty.",
  },
  {
    question: "Can I visit your workshop?",
    answer:
      "Absolutely! We welcome visitors to our Oslo showroom. Please schedule an appointment so we can give you our full attention.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 bg-[var(--background)] min-h-screen">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[var(--accent)] tracking-[0.3em] text-sm font-medium mb-4">
            GET IN TOUCH
          </p>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl font-bold mb-6">
            Contact Us
          </h1>
          <p className="text-[var(--foreground-muted)] max-w-2xl mx-auto">
            Have questions about our grills or interested in a custom project?
            We&apos;d love to hear from you.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
        >
          {contactInfo.map((info) => (
            <div
              key={info.title}
              className="bg-[var(--background-secondary)] p-6 text-center"
            >
              <div className="w-12 h-12 bg-[var(--background)] rounded-full flex items-center justify-center mx-auto mb-4">
                <info.icon className="w-6 h-6 text-[var(--accent)]" />
              </div>
              <h3 className="font-medium mb-2">{info.title}</h3>
              {info.details.map((detail) => (
                <p key={detail} className="text-sm text-[var(--foreground-muted)]">
                  {detail}
                </p>
              ))}
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-6">
              Send Us a Message
            </h2>

            {submitted ? (
              <div className="bg-[var(--background-secondary)] p-8 text-center">
                <div className="w-16 h-16 bg-[var(--accent)] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 text-[var(--background)]" />
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold mb-4">
                  Message Sent
                </h3>
                <p className="text-[var(--foreground-muted)]">
                  Thank you for reaching out. We&apos;ll get back to you within 24
                  hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-[var(--background-secondary)] border border-[var(--background-secondary)] px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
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
                      className="w-full bg-[var(--background-secondary)] border border-[var(--background-secondary)] px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Subject *
                  </label>
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full bg-[var(--background-secondary)] border border-[var(--background-secondary)] px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="custom">Custom Order</option>
                    <option value="support">Product Support</option>
                    <option value="wholesale">Wholesale</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-[var(--background-secondary)] border border-[var(--background-secondary)] px-4 py-3 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Send Message
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </form>
            )}
          </motion.div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-[var(--background-secondary)] border border-transparent hover:border-[var(--accent)]/20 transition-colors"
                >
                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === index ? null : index)
                    }
                    className="w-full p-6 text-left flex items-center justify-between"
                  >
                    <span className="font-medium">{faq.question}</span>
                    <span className="text-[var(--accent)] text-2xl">
                      {openFaq === index ? "−" : "+"}
                    </span>
                  </button>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-6"
                    >
                      <p className="text-[var(--foreground-muted)]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24"
        >
          <div className="aspect-[21/9] bg-[var(--background-secondary)] rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-[var(--accent)] mx-auto mb-4" />
              <p className="text-[var(--foreground-muted)]">
                Interactive Map - Oslo Showroom
              </p>
              <p className="text-sm text-[var(--foreground-muted)] mt-1">
                Storgata 45, 0182 Oslo, Norway
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}
