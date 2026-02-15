import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Flame, Instagram, Facebook, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  shop: [
    { href: "/grills", label: "All Grills" },
    { href: "/grills?santa-maria", label: "Santa Maria Series" },
    { href: "/grills?accessories", label: "Accessories" },
    { href: "/grills?spare-parts", label: "Spare Parts" },
    { href: "/custom", label: "Custom Orders" },
  ],
  company: [
    { href: "/story", label: "Our Story" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ],
  support: [
    { href: "/contact", label: "FAQ" },
    { href: "/contact", label: "Shipping" },
    { href: "/contact", label: "Returns" },
    { href: "/contact", label: "Warranty" },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--background-secondary)] border-t border-[var(--background)]">
      <Container>
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Flame className="w-8 h-8 text-[var(--accent)]" />
              <div className="flex flex-col">
                <span className="font-[family-name:var(--font-playfair)] text-lg font-bold tracking-wider">
                  OSLO
                </span>
                <span className="text-[10px] tracking-[0.3em] text-[var(--foreground-muted)] -mt-1">
                  CUSTOMSHOP
                </span>
              </div>
            </Link>
            <p className="text-[var(--foreground-muted)] max-w-sm mb-6">
              Premium Santa Maria grills featuring vintage Campagnolo crank
              elevators. Handcrafted in Norway. Mastered by fire.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[var(--background)] flex items-center justify-center text-[var(--foreground-muted)] hover:text-[var(--accent)] hover:bg-[var(--background)] transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[var(--background)] flex items-center justify-center text-[var(--foreground-muted)] hover:text-[var(--accent)] hover:bg-[var(--background)] transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-lg mb-6">
              Shop
            </h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-lg mb-6">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-lg mb-6">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-[var(--foreground-muted)]">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>
                  Storgata 45
                  <br />
                  0182 Oslo, Norway
                </span>
              </li>
              <li>
                <a
                  href="tel:+4712345678"
                  className="flex items-center gap-3 text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors"
                >
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span>+47 123 45 678</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@oslocustomshop.no"
                  className="flex items-center gap-3 text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors"
                >
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <span>hello@oslocustomshop.no</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-[var(--background)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--foreground-muted)]">
            {currentYear} Oslo Customshop. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-[var(--foreground-muted)]">
            <Link href="/" className="hover:text-[var(--accent)] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/" className="hover:text-[var(--accent)] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
