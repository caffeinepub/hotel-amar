import { useCounter, useScrollAnimation } from "../hooks/useScrollAnimation";

function AnimatedStat({
  target,
  label,
  suffix,
  isVisible,
}: { target: number; label: string; suffix: string; isVisible: boolean }) {
  const count = useCounter(target, isVisible);
  return (
    <div className="text-center px-6 py-4">
      <div
        className="font-cinzel font-bold text-3xl md:text-4xl mb-1"
        style={{ color: "oklch(0.70 0.10 75)" }}
      >
        {count.toLocaleString()}
        {suffix}
      </div>
      <div
        className="font-inter text-xs uppercase tracking-widest"
        style={{ color: "oklch(0.45 0.02 65)" }}
      >
        {label}
      </div>
    </div>
  );
}

export default function AboutSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="about"
      className="py-24 px-4"
      style={{ background: "oklch(0.96 0.015 85)" }}
    >
      <div
        ref={ref}
        className={`max-w-4xl mx-auto text-center section-animate ${isVisible ? "visible" : ""}`}
      >
        <p
          className="font-inter text-xs uppercase tracking-widest mb-4"
          style={{ color: "oklch(0.70 0.10 75)", letterSpacing: "0.35em" }}
        >
          ✦ Our Story ✦
        </p>
        <h2 className="section-heading mb-4">About Hotel Amar</h2>
        <span className="gold-divider mb-8" />
        <p
          className="font-inter text-base md:text-lg leading-relaxed mb-6 max-w-2xl mx-auto"
          style={{ color: "oklch(0.35 0.01 65)" }}
        >
          Nestled on the iconic Fatehabad Road in the heart of Tajganj — Agra’s
          most vibrant tourist district — Hotel Amar offers a sanctuary of
          refined elegance just moments from the Taj Mahal. Our 4-star property
          blends timeless Mughal-inspired aesthetics with contemporary comforts,
          ensuring every guest experiences the warmth of true Indian
          hospitality.
        </p>
        <p
          className="font-inter text-base leading-relaxed max-w-2xl mx-auto"
          style={{ color: "oklch(0.45 0.02 65)" }}
        >
          Surrounded by world-class dining, artisan shops, and the iconic Taj
          Mahal at your doorstep, Hotel Amar is the perfect base to explore one
          of the Seven Wonders of the World — in comfort, luxury, and style.
        </p>

        {/* Stats */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 mt-16 divide-x"
          style={{
            border: "1px solid oklch(0.70 0.10 75 / 30%)",
          }}
        >
          <AnimatedStat
            target={4}
            label="Star Rating"
            suffix=".0 ★"
            isVisible={isVisible}
          />
          <AnimatedStat
            target={7000}
            label="Guest Reviews"
            suffix="+"
            isVisible={isVisible}
          />
          <div className="text-center px-6 py-4">
            <div
              className="font-cinzel font-bold text-3xl md:text-4xl mb-1"
              style={{ color: "oklch(0.70 0.10 75)" }}
            >
              2 PM
            </div>
            <div
              className="font-inter text-xs uppercase tracking-widest"
              style={{ color: "oklch(0.45 0.02 65)" }}
            >
              Check-In
            </div>
          </div>
          <div className="text-center px-6 py-4">
            <div
              className="font-cinzel font-bold text-3xl md:text-4xl mb-1"
              style={{ color: "oklch(0.70 0.10 75)" }}
            >
              11 AM
            </div>
            <div
              className="font-inter text-xs uppercase tracking-widest"
              style={{ color: "oklch(0.45 0.02 65)" }}
            >
              Check-Out
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
