import {
  Briefcase,
  Clock,
  Heart,
  MapPin,
  ParkingCircle,
  Sparkles,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const amenities = [
  { icon: Wifi, label: "Free Wi-Fi" },
  { icon: ParkingCircle, label: "Free Parking" },
  { icon: Clock, label: "24/7 Service" },
  { icon: MapPin, label: "Prime Location" },
  { icon: UtensilsCrossed, label: "Restaurant & Bar" },
  { icon: Sparkles, label: "Spa & Wellness" },
  { icon: Heart, label: "LGBTQ+ Friendly" },
  { icon: Briefcase, label: "Travel Desk" },
];

export default function AmenitiesSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="amenities"
      className="py-24 px-4"
      style={{ background: "oklch(0.88 0.04 80)" }}
    >
      <div className="max-w-5xl mx-auto">
        <div
          ref={ref}
          className={`text-center mb-16 section-animate ${isVisible ? "visible" : ""}`}
        >
          <p
            className="font-inter text-xs uppercase tracking-widest mb-4"
            style={{ color: "oklch(0.55 0.08 68)", letterSpacing: "0.35em" }}
          >
            ✦ Comforts & Services ✦
          </p>
          <h2 className="section-heading mb-4">Exceptional Amenities</h2>
          <span className="gold-divider mb-0" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {amenities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`flex flex-col items-center gap-4 p-6 text-center section-animate section-animate-delay-${Math.min(idx + 1, 4)} ${isVisible ? "visible" : ""}`}
                style={{
                  border: "1px solid oklch(0.70 0.10 75 / 40%)",
                  background: "oklch(0.92 0.025 82)",
                  transition: "all 0.3s ease",
                }}
                data-ocid={`amenities.item.${idx + 1}`}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center"
                  style={{ color: "oklch(0.70 0.10 75)" }}
                >
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <span
                  className="font-inter text-sm uppercase tracking-wide font-medium"
                  style={{ color: "oklch(0.22 0.01 65)" }}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
