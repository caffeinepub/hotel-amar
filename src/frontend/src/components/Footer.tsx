import { useState } from "react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Rooms & Suites", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const year = new Date().getFullYear();

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer
      style={{
        background: "oklch(0.10 0 0)",
        borderTop: "1px solid oklch(0.70 0.10 75 / 25%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span
                className="font-cinzel font-bold text-2xl"
                style={{ color: "oklch(0.70 0.10 75)" }}
              >
                ✦
              </span>
              <span
                className="font-cinzel font-bold text-xl tracking-widest"
                style={{ color: "oklch(0.70 0.10 75)" }}
              >
                HOTEL AMAR
              </span>
            </div>
            <p
              className="font-inter text-xs uppercase tracking-widest mb-4"
              style={{ color: "oklch(0.55 0.02 70)", letterSpacing: "0.25em" }}
            >
              AGRA, INDIA
            </p>
            <p
              className="font-inter text-sm leading-relaxed mb-6"
              style={{ color: "oklch(0.55 0.02 65)" }}
            >
              A premium 4-star sanctuary near the Taj Mahal, offering luxury,
              warmth, and unforgettable experiences.
            </p>
            <div className="flex gap-4">
              {[
                {
                  Icon: SiInstagram,
                  href: "https://instagram.com",
                  label: "Instagram",
                },
                {
                  Icon: SiFacebook,
                  href: "https://facebook.com",
                  label: "Facebook",
                },
                { Icon: SiX, href: "https://x.com", label: "X / Twitter" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center transition-colors"
                  style={{
                    border: "1px solid oklch(0.70 0.10 75 / 40%)",
                    color: "oklch(0.65 0.04 75)",
                  }}
                  data-ocid="footer.link"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4
              className="font-cinzel text-sm uppercase tracking-widest mb-6"
              style={{ color: "oklch(0.70 0.10 75)" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.href)}
                    className="font-inter text-sm transition-colors hover:opacity-80"
                    style={{ color: "oklch(0.60 0.02 70)" }}
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter + Contact */}
          <div>
            <h4
              className="font-cinzel text-sm uppercase tracking-widest mb-6"
              style={{ color: "oklch(0.70 0.10 75)" }}
            >
              Stay Connected
            </h4>
            <p
              className="font-inter text-sm mb-4"
              style={{ color: "oklch(0.55 0.02 65)" }}
            >
              Subscribe for exclusive offers and travel inspiration.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2 mb-8">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                style={{
                  flex: 1,
                  background: "oklch(0.16 0 0)",
                  border: "1px solid oklch(0.35 0.02 75)",
                  padding: "0.625rem 0.875rem",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.8125rem",
                  color: "oklch(0.88 0.01 80)",
                  outline: "none",
                }}
                required
                data-ocid="footer.input"
              />
              <button
                type="submit"
                className="btn-gold px-4 py-2 text-xs"
                data-ocid="footer.submit_button"
              >
                Subscribe
              </button>
            </form>
            <div className="space-y-2">
              <div
                className="font-inter text-sm"
                style={{ color: "oklch(0.55 0.02 65)" }}
              >
                📞{" "}
                <a
                  href="tel:+919837036767"
                  style={{ color: "oklch(0.65 0.04 75)" }}
                >
                  +91 98370 36767
                </a>
              </div>
              <div
                className="font-inter text-sm"
                style={{ color: "oklch(0.55 0.02 65)" }}
              >
                🌐{" "}
                <a
                  href="https://hotelamar.com"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "oklch(0.65 0.04 75)" }}
                >
                  hotelamar.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid oklch(0.70 0.10 75 / 20%)" }}
        >
          <p
            className="font-inter text-xs"
            style={{ color: "oklch(0.45 0.01 65)" }}
          >
            © {year} Hotel Amar. All rights reserved. ·{" "}
            <a
              href="https://hotelamar.com"
              target="_blank"
              rel="noreferrer"
              style={{ color: "oklch(0.55 0.04 72)" }}
            >
              hotelamar.com
            </a>
          </p>
          <p
            className="font-inter text-xs"
            style={{ color: "oklch(0.40 0.01 65)" }}
          >
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noreferrer"
              style={{ color: "oklch(0.55 0.04 72)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
