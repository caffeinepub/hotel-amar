import { Clock, Globe, MapPin, Phone } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function LocationSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="location"
      className="py-24 px-4"
      style={{ background: "oklch(0.96 0.015 85)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`text-center mb-16 section-animate ${isVisible ? "visible" : ""}`}
        >
          <p
            className="font-inter text-xs uppercase tracking-widest mb-4"
            style={{ color: "oklch(0.70 0.10 75)", letterSpacing: "0.35em" }}
          >
            ✦ How to Find Us ✦
          </p>
          <h2 className="section-heading mb-4">Find Us in the Heart of Agra</h2>
          <span className="gold-divider mb-6" />
          <p
            className="font-inter text-base max-w-2xl mx-auto"
            style={{ color: "oklch(0.45 0.02 65)" }}
          >
            Located on the famous Fatehabad Road in Tajganj — the bustling
            tourist hub of Agra, just minutes away from the magnificent Taj
            Mahal, Agra Fort, and the city's finest dining and shopping.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2">
            <iframe
              title="Hotel Amar Location"
              src="https://maps.google.com/maps?q=Hotel+Amar+Fatehabad+Road+Agra&output=embed&z=15"
              width="100%"
              height="400"
              style={{
                border: "1px solid oklch(0.70 0.10 75 / 40%)",
                display: "block",
              }}
              allowFullScreen
              loading="lazy"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col gap-6 justify-center">
            <div
              className="p-6"
              style={{
                border: "1px solid oklch(0.70 0.10 75 / 30%)",
                background: "oklch(0.99 0.008 82)",
              }}
            >
              <div className="space-y-4">
                <div className="flex gap-3">
                  <MapPin
                    size={18}
                    style={{
                      color: "oklch(0.70 0.10 75)",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                  <div>
                    <div
                      className="font-inter font-semibold text-sm mb-1"
                      style={{ color: "oklch(0.20 0.01 65)" }}
                    >
                      Address
                    </div>
                    <div
                      className="font-inter text-sm"
                      style={{ color: "oklch(0.45 0.02 65)" }}
                    >
                      Fatehabad Road, Tourist Complex Area,
                      <br />
                      Tajganj, Agra, Uttar Pradesh 282001, India
                    </div>
                  </div>
                </div>
                <div
                  className="h-px"
                  style={{ background: "oklch(0.70 0.10 75 / 25%)" }}
                />
                <div className="flex gap-3">
                  <Phone
                    size={18}
                    style={{
                      color: "oklch(0.70 0.10 75)",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                  <div>
                    <div
                      className="font-inter font-semibold text-sm mb-1"
                      style={{ color: "oklch(0.20 0.01 65)" }}
                    >
                      Phone
                    </div>
                    <a
                      href="tel:+919837036767"
                      className="font-inter text-sm"
                      style={{ color: "oklch(0.45 0.02 65)" }}
                    >
                      +91 98370 36767
                    </a>
                  </div>
                </div>
                <div
                  className="h-px"
                  style={{ background: "oklch(0.70 0.10 75 / 25%)" }}
                />
                <div className="flex gap-3">
                  <Globe
                    size={18}
                    style={{
                      color: "oklch(0.70 0.10 75)",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                  <div>
                    <div
                      className="font-inter font-semibold text-sm mb-1"
                      style={{ color: "oklch(0.20 0.01 65)" }}
                    >
                      Website
                    </div>
                    <a
                      href="https://hotelamar.com"
                      target="_blank"
                      rel="noreferrer"
                      className="font-inter text-sm"
                      style={{ color: "oklch(0.55 0.08 72)" }}
                    >
                      hotelamar.com
                    </a>
                  </div>
                </div>
                <div
                  className="h-px"
                  style={{ background: "oklch(0.70 0.10 75 / 25%)" }}
                />
                <div className="flex gap-3">
                  <Clock
                    size={18}
                    style={{
                      color: "oklch(0.70 0.10 75)",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                  <div>
                    <div
                      className="font-inter font-semibold text-sm mb-1"
                      style={{ color: "oklch(0.20 0.01 65)" }}
                    >
                      Hours
                    </div>
                    <div
                      className="font-inter text-sm"
                      style={{ color: "oklch(0.45 0.02 65)" }}
                    >
                      Check-in: 2:00 PM
                      <br />
                      Check-out: 11:00 AM
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="p-4 flex items-center gap-3"
              style={{
                background: "oklch(0.70 0.10 75 / 12%)",
                border: "1px solid oklch(0.70 0.10 75 / 35%)",
              }}
            >
              <span className="text-2xl">🕌</span>
              <div>
                <div
                  className="font-cinzel text-sm font-semibold"
                  style={{ color: "oklch(0.55 0.08 68)" }}
                >
                  Taj Mahal — 2.5 km
                </div>
                <div
                  className="font-inter text-xs"
                  style={{ color: "oklch(0.45 0.02 65)" }}
                >
                  5-minute drive · 30-min walk
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
