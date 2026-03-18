import { useScrollAnimation } from "../hooks/useScrollAnimation";

const reviews = [
  {
    id: 1,
    quote:
      "Staying at Hotel Amar was a dream. Woke up knowing the Taj Mahal was a short walk away — breathtaking! The rooms are immaculate and the staff incredibly warm.",
    name: "Sophie Marchand",
    origin: "Paris, France",
    stars: 5,
  },
  {
    id: 2,
    quote:
      "Perfect blend of luxury and affordability. The heritage suite is stunning with Mughal-inspired decor. Superb location, fantastic food, and genuinely caring staff.",
    name: "James Whitfield",
    origin: "London, UK",
    stars: 5,
  },
  {
    id: 3,
    quote:
      "An absolutely wonderful experience for our honeymoon. Hotel Amar made everything special — the Taj Mahal sunrise view from the terrace was utterly unforgettable.",
    name: "Priya & Rahul Sharma",
    origin: "Mumbai, India",
    stars: 5,
  },
  {
    id: 4,
    quote:
      "Top-class service and a prime location. The team helped us arrange a private Taj Mahal sunrise tour. Will absolutely return on our next Agra visit.",
    name: "Chen Wei",
    origin: "Shanghai, China",
    stars: 4,
  },
];

export default function ReviewsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="reviews"
      className="py-24 px-4"
      style={{ background: "oklch(0.12 0 0)" }}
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
            ✦ Testimonials ✦
          </p>
          <h2 className="section-heading-light mb-4">Guest Reviews</h2>
          <span className="gold-divider mb-8" />
          <div className="flex flex-col items-center gap-2">
            <div
              className="font-cinzel font-bold text-6xl"
              style={{ color: "oklch(0.70 0.10 75)" }}
            >
              4.0
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="text-2xl"
                  style={{ color: "oklch(0.70 0.10 75)" }}
                >
                  ★
                </span>
              ))}
              <span
                className="text-2xl"
                style={{ color: "oklch(0.70 0.10 75 / 35%)" }}
              >
                ★
              </span>
            </div>
            <div
              className="font-inter text-sm"
              style={{ color: "oklch(0.65 0.02 75)" }}
            >
              Based on 7,000+ verified reviews
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, idx) => (
            <div
              key={review.id}
              className={`p-8 section-animate section-animate-delay-${Math.min(idx + 1, 4)} ${isVisible ? "visible" : ""}`}
              style={{
                background: "oklch(0.16 0 0)",
                border: "1px solid oklch(0.70 0.10 75 / 20%)",
              }}
              data-ocid={`reviews.item.${idx + 1}`}
            >
              <div className="flex gap-0.5 mb-4">
                {"★"
                  .repeat(review.stars)
                  .split("")
                  .map((star, i) => (
                    <span
                      key={`${review.id}-s-${i}`}
                      style={{ color: "oklch(0.70 0.10 75)" }}
                    >
                      {star}
                    </span>
                  ))}
                {review.stars < 5 && (
                  <span style={{ color: "oklch(0.70 0.10 75 / 35%)" }}>★</span>
                )}
              </div>
              <p
                className="font-inter text-sm leading-relaxed mb-6 italic"
                style={{ color: "oklch(0.80 0.01 80)" }}
              >
                &ldquo;{review.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-cinzel font-bold text-sm"
                  style={{
                    background: "oklch(0.70 0.10 75 / 20%)",
                    color: "oklch(0.70 0.10 75)",
                  }}
                >
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div
                    className="font-cinzel text-sm font-semibold"
                    style={{ color: "oklch(0.90 0.01 80)" }}
                  >
                    {review.name}
                  </div>
                  <div
                    className="font-inter text-xs"
                    style={{ color: "oklch(0.55 0.02 70)" }}
                  >
                    {review.origin}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
