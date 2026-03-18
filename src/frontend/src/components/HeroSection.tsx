import { useState } from "react";

export default function HeroSection() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  const scrollToRooms = () => {
    const el = document.querySelector("#rooms");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToBooking = () => {
    const el = document.querySelector("#booking");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col"
      data-ocid="hero.section"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hotel-hero.dim_1600x900.jpg"
          alt="Hotel Amar Agra"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.08 0 0 / 55%) 0%, oklch(0.08 0 0 / 40%) 50%, oklch(0.08 0 0 / 70%) 100%)",
          }}
        />
      </div>

      {/* Hero content */}
      <div className="relative flex-1 flex flex-col items-center justify-center text-center px-4 pt-32 pb-48">
        <p
          className="font-inter text-xs uppercase tracking-widest mb-6"
          style={{ color: "oklch(0.70 0.10 75)", letterSpacing: "0.35em" }}
        >
          ✦ Fatehabad Road, Tajganj, Agra ✦
        </p>
        <h1
          className="font-cinzel font-bold text-4xl md:text-5xl lg:text-6xl uppercase mb-6 leading-tight max-w-4xl"
          style={{ color: "oklch(0.97 0.01 80)", letterSpacing: "0.06em" }}
        >
          Experience Luxury
          <br />
          Near the Taj Mahal
        </h1>
        <p
          className="font-inter text-lg md:text-xl max-w-xl mb-10"
          style={{ color: "oklch(0.88 0.02 80)" }}
        >
          A premium 4-star stay in the heart of Agra — where timeless elegance
          meets warm Indian hospitality.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button
            type="button"
            onClick={scrollToBooking}
            className="btn-gold px-8 py-4"
            data-ocid="hero.primary_button"
          >
            Book Now
          </button>
          <button
            type="button"
            onClick={scrollToRooms}
            className="btn-outline-gold px-8 py-4"
            data-ocid="hero.secondary_button"
          >
            View Rooms
          </button>
        </div>
        <div className="mt-10 flex items-center gap-3">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4].map((i) => (
              <span key={i} style={{ color: "oklch(0.70 0.10 75)" }}>
                ★
              </span>
            ))}
            <span style={{ color: "oklch(0.70 0.10 75 / 40%)" }}>★</span>
          </div>
          <span
            className="font-inter text-sm"
            style={{ color: "oklch(0.80 0.02 80)" }}
          >
            4.0 · 7,000+ Reviews
          </span>
        </div>
      </div>

      {/* Floating booking bar */}
      <div className="absolute bottom-0 left-0 right-0">
        <div
          className="max-w-5xl mx-auto shadow-2xl"
          style={{
            background: "oklch(0.11 0 0 / 95%)",
            border: "1px solid oklch(0.70 0.10 75 / 40%)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-0">
            <div
              className="flex flex-col px-6 py-4 border-b sm:border-b-0 sm:border-r"
              style={{ borderColor: "oklch(0.70 0.10 75 / 25%)" }}
            >
              <label
                htmlFor="hero-checkin"
                className="font-inter text-xs uppercase tracking-widest mb-1"
                style={{ color: "oklch(0.70 0.10 75)" }}
              >
                Check-In
              </label>
              <input
                id="hero-checkin"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="bg-transparent font-inter text-sm outline-none"
                style={{ color: "oklch(0.90 0.01 80)", colorScheme: "dark" }}
                data-ocid="hero.input"
              />
            </div>
            <div
              className="flex flex-col px-6 py-4 border-b sm:border-b-0 sm:border-r"
              style={{ borderColor: "oklch(0.70 0.10 75 / 25%)" }}
            >
              <label
                htmlFor="hero-checkout"
                className="font-inter text-xs uppercase tracking-widest mb-1"
                style={{ color: "oklch(0.70 0.10 75)" }}
              >
                Check-Out
              </label>
              <input
                id="hero-checkout"
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="bg-transparent font-inter text-sm outline-none"
                style={{ color: "oklch(0.90 0.01 80)", colorScheme: "dark" }}
                data-ocid="hero.input"
              />
            </div>
            <div
              className="flex flex-col px-6 py-4 border-b sm:border-b-0 sm:border-r"
              style={{ borderColor: "oklch(0.70 0.10 75 / 25%)" }}
            >
              <label
                htmlFor="hero-guests"
                className="font-inter text-xs uppercase tracking-widest mb-1"
                style={{ color: "oklch(0.70 0.10 75)" }}
              >
                Guests
              </label>
              <select
                id="hero-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="bg-transparent font-inter text-sm outline-none"
                style={{ color: "oklch(0.90 0.01 80)", colorScheme: "dark" }}
                data-ocid="hero.select"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option
                    key={n}
                    value={n}
                    style={{ background: "oklch(0.12 0 0)" }}
                  >
                    {n} Guest{n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={scrollToBooking}
              className="btn-gold flex items-center justify-center py-4 px-6"
              data-ocid="hero.submit_button"
            >
              Check Availability
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
