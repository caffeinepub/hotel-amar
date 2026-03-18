import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Rooms & Suites", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "oklch(0.12 0 0 / 95%)" : "oklch(0.12 0 0)",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: "1px solid oklch(0.70 0.10 75 / 30%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between py-3">
        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          data-ocid="nav.toggle"
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 h-0.5"
            style={{ background: "oklch(0.70 0.10 75)" }}
          />
          <span
            className="block w-6 h-0.5"
            style={{ background: "oklch(0.70 0.10 75)" }}
          />
          <span
            className="block w-6 h-0.5"
            style={{ background: "oklch(0.70 0.10 75)" }}
          />
        </button>

        {/* Brand Center */}
        <button
          type="button"
          className="flex flex-col items-center flex-1 md:flex-none gap-0.5"
          onClick={() => handleNav("#hero")}
          data-ocid="nav.link"
        >
          <div className="flex items-center gap-2">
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
            <span
              className="font-cinzel font-bold text-2xl"
              style={{ color: "oklch(0.70 0.10 75)" }}
            >
              ✦
            </span>
          </div>
          <span
            className="text-xs tracking-widest font-inter"
            style={{ color: "oklch(0.70 0.02 75)", letterSpacing: "0.3em" }}
          >
            AGRA, INDIA
          </span>
        </button>

        {/* Book Now */}
        <button
          type="button"
          onClick={() => handleNav("#booking")}
          className="btn-gold hidden md:block"
          data-ocid="nav.primary_button"
        >
          Book Now
        </button>
      </div>

      {/* Secondary Nav */}
      <div
        className="hidden md:block border-t"
        style={{ borderColor: "oklch(0.70 0.10 75 / 30%)" }}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-8 py-2">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="font-inter text-xs uppercase tracking-widest transition-colors hover:opacity-100"
              style={{ color: "oklch(0.80 0.04 75)", letterSpacing: "0.15em" }}
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t"
          style={{
            borderColor: "oklch(0.70 0.10 75 / 30%)",
            background: "oklch(0.12 0 0)",
          }}
        >
          <nav className="flex flex-col py-2">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-left px-6 py-3 font-inter text-xs uppercase tracking-widest"
                style={{ color: "oklch(0.80 0.04 75)" }}
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
            <div className="px-6 pb-3 pt-1">
              <button
                type="button"
                onClick={() => handleNav("#booking")}
                className="btn-gold w-full"
                data-ocid="nav.primary_button"
              >
                Book Now
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
