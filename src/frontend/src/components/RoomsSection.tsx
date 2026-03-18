import { useScrollAnimation } from "../hooks/useScrollAnimation";

const rooms = [
  {
    id: 1,
    name: "Royal Deluxe Room",
    image: "/assets/generated/room-deluxe.dim_800x600.jpg",
    price: "₹1,600",
    description:
      "A beautifully appointed room with modern furnishings, warm lighting, and all the comforts of a premium stay — perfect for couples and solo travelers.",
    features: [
      "Free High-Speed Wi-Fi",
      "King-Size Bed",
      "Modern Interiors",
      "24/7 Room Service",
    ],
  },
  {
    id: 2,
    name: "Premier Suite",
    image: "/assets/generated/room-suite.dim_800x600.jpg",
    price: "₹2,800",
    description:
      "Spacious and sophisticated, our Premier Suite features a separate sitting area, premium bedding, and panoramic views of the Agra skyline.",
    features: [
      "Separate Living Area",
      "King-Size Bed",
      "Marble Bathroom",
      "Complimentary Minibar",
    ],
  },
  {
    id: 3,
    name: "Heritage Suite",
    image: "/assets/generated/room-heritage.dim_800x600.jpg",
    price: "₹4,200",
    description:
      "Our crown jewel — an opulent heritage-inspired suite adorned with Mughal motifs, handcrafted furnishings, and exclusive butler service.",
    features: [
      "Mughal-Inspired Décor",
      "Private Butler",
      "Jacuzzi Bath",
      "Taj Mahal View",
    ],
  },
];

export default function RoomsSection() {
  const { ref, isVisible } = useScrollAnimation();

  const scrollToBooking = () => {
    const el = document.querySelector("#booking");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="rooms"
      className="py-24 px-4"
      style={{ background: "oklch(0.94 0.012 83)" }}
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
            ✦ Accommodation ✦
          </p>
          <h2 className="section-heading mb-4">Rooms &amp; Suites</h2>
          <span className="gold-divider mb-0" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room, idx) => (
            <div
              key={room.id}
              className={`hover-lift section-animate section-animate-delay-${idx + 1} ${isVisible ? "visible" : ""}`}
              style={{
                background: "oklch(1 0 0)",
                border: "1px solid oklch(0.85 0.02 80)",
              }}
              data-ocid={`rooms.item.${idx + 1}`}
            >
              <div className="gallery-img-wrap aspect-video">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3
                  className="font-cinzel font-semibold text-lg uppercase tracking-wide mb-2"
                  style={{ color: "oklch(0.15 0 0)" }}
                >
                  {room.name}
                </h3>
                <div
                  className="w-10 h-px mb-4"
                  style={{ background: "oklch(0.70 0.10 75)" }}
                />
                <p
                  className="font-inter text-sm leading-relaxed mb-4"
                  style={{ color: "oklch(0.45 0.02 65)" }}
                >
                  {room.description}
                </p>
                <ul className="space-y-1.5 mb-6">
                  {room.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 font-inter text-xs"
                      style={{ color: "oklch(0.35 0.01 65)" }}
                    >
                      <span style={{ color: "oklch(0.70 0.10 75)" }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <span
                      className="font-inter text-xs"
                      style={{ color: "oklch(0.55 0.02 65)" }}
                    >
                      From{" "}
                    </span>
                    <span
                      className="font-cinzel font-bold text-xl"
                      style={{ color: "oklch(0.70 0.10 75)" }}
                    >
                      {room.price}
                    </span>
                    <span
                      className="font-inter text-xs"
                      style={{ color: "oklch(0.55 0.02 65)" }}
                    >
                      /night
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={scrollToBooking}
                    className="btn-gold text-xs px-4 py-2"
                    data-ocid={`rooms.primary_button.${idx + 1}`}
                  >
                    Book Room
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
