import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitBooking } from "../hooks/useQueries";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const roomTypes = ["Royal Deluxe Room", "Premier Suite", "Heritage Suite"];

const fieldStyle = {
  background: "oklch(0.18 0 0)",
  border: "1px solid oklch(0.35 0.02 75)",
  padding: "0.75rem 1rem",
  fontFamily: "Inter, sans-serif",
  fontSize: "0.875rem",
  color: "oklch(0.92 0.01 80)",
  width: "100%",
  outline: "none",
};

export default function BookingSection() {
  const { ref, isVisible } = useScrollAnimation();
  const { mutate, isPending } = useSubmitBooking();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    roomType: roomTypes[0],
    checkIn: "",
    checkOut: "",
    guests: 2,
    specialRequests: "",
  });

  const handleChange = (field: string, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.checkIn || !form.checkOut) {
      toast.error("Please fill in all required fields.");
      return;
    }
    mutate(
      { ...form, guests: Number(form.guests) },
      {
        onSuccess: () => {
          toast.success(
            "Reservation request sent! We will contact you shortly.",
          );
          setForm({
            name: "",
            email: "",
            phone: "",
            roomType: roomTypes[0],
            checkIn: "",
            checkOut: "",
            guests: 2,
            specialRequests: "",
          });
        },
        onError: () => {
          toast.error(
            "Failed to submit. Please try again or call us directly.",
          );
        },
      },
    );
  };

  return (
    <section
      id="booking"
      className="py-24 px-4"
      style={{ background: "oklch(0.14 0 0)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div
          ref={ref}
          className={`text-center mb-12 section-animate ${isVisible ? "visible" : ""}`}
        >
          <p
            className="font-inter text-xs uppercase tracking-widest mb-4"
            style={{ color: "oklch(0.70 0.10 75)", letterSpacing: "0.35em" }}
          >
            ✦ Make a Reservation ✦
          </p>
          <h2 className="section-heading-light mb-4">Reserve Your Stay</h2>
          <span className="gold-divider mb-6" />
          <div
            className="inline-block px-6 py-2 font-inter text-sm"
            style={{
              border: "1px solid oklch(0.70 0.10 75 / 40%)",
              color: "oklch(0.80 0.04 78)",
            }}
          >
            From{" "}
            <span
              className="font-cinzel font-bold"
              style={{ color: "oklch(0.70 0.10 75)" }}
            >
              ₹1,600/night
            </span>{" "}
            — Luxury made affordable
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className={`section-animate section-animate-delay-2 ${isVisible ? "visible" : ""}`}
          data-ocid="booking.modal"
        >
          <div
            className="p-8"
            style={{
              border: "1px solid oklch(0.70 0.10 75 / 25%)",
              background: "oklch(0.11 0 0)",
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label
                  htmlFor="b-name"
                  className="block font-inter text-xs uppercase tracking-wider mb-2"
                  style={{ color: "oklch(0.65 0.04 75)" }}
                >
                  Full Name *
                </label>
                <input
                  id="b-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Your full name"
                  required
                  style={fieldStyle}
                  data-ocid="booking.input"
                />
              </div>
              <div>
                <label
                  htmlFor="b-email"
                  className="block font-inter text-xs uppercase tracking-wider mb-2"
                  style={{ color: "oklch(0.65 0.04 75)" }}
                >
                  Email Address *
                </label>
                <input
                  id="b-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="your@email.com"
                  required
                  style={fieldStyle}
                  data-ocid="booking.input"
                />
              </div>
              <div>
                <label
                  htmlFor="b-phone"
                  className="block font-inter text-xs uppercase tracking-wider mb-2"
                  style={{ color: "oklch(0.65 0.04 75)" }}
                >
                  Phone Number
                </label>
                <input
                  id="b-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  style={fieldStyle}
                  data-ocid="booking.input"
                />
              </div>
              <div>
                <label
                  htmlFor="b-room"
                  className="block font-inter text-xs uppercase tracking-wider mb-2"
                  style={{ color: "oklch(0.65 0.04 75)" }}
                >
                  Room Type
                </label>
                <select
                  id="b-room"
                  value={form.roomType}
                  onChange={(e) => handleChange("roomType", e.target.value)}
                  style={fieldStyle}
                  data-ocid="booking.select"
                >
                  {roomTypes.map((r) => (
                    <option
                      key={r}
                      value={r}
                      style={{ background: "oklch(0.15 0 0)" }}
                    >
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="b-checkin"
                  className="block font-inter text-xs uppercase tracking-wider mb-2"
                  style={{ color: "oklch(0.65 0.04 75)" }}
                >
                  Check-In Date *
                </label>
                <input
                  id="b-checkin"
                  type="date"
                  value={form.checkIn}
                  onChange={(e) => handleChange("checkIn", e.target.value)}
                  required
                  style={{ ...fieldStyle, colorScheme: "dark" }}
                  data-ocid="booking.input"
                />
              </div>
              <div>
                <label
                  htmlFor="b-checkout"
                  className="block font-inter text-xs uppercase tracking-wider mb-2"
                  style={{ color: "oklch(0.65 0.04 75)" }}
                >
                  Check-Out Date *
                </label>
                <input
                  id="b-checkout"
                  type="date"
                  value={form.checkOut}
                  onChange={(e) => handleChange("checkOut", e.target.value)}
                  required
                  style={{ ...fieldStyle, colorScheme: "dark" }}
                  data-ocid="booking.input"
                />
              </div>
              <div>
                <label
                  htmlFor="b-guests"
                  className="block font-inter text-xs uppercase tracking-wider mb-2"
                  style={{ color: "oklch(0.65 0.04 75)" }}
                >
                  Number of Guests
                </label>
                <select
                  id="b-guests"
                  value={form.guests}
                  onChange={(e) =>
                    handleChange("guests", Number(e.target.value))
                  }
                  style={fieldStyle}
                  data-ocid="booking.select"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option
                      key={n}
                      value={n}
                      style={{ background: "oklch(0.15 0 0)" }}
                    >
                      {n} Guest{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mb-6">
              <label
                htmlFor="b-special"
                className="block font-inter text-xs uppercase tracking-wider mb-2"
                style={{ color: "oklch(0.65 0.04 75)" }}
              >
                Special Requests
              </label>
              <textarea
                id="b-special"
                value={form.specialRequests}
                onChange={(e) =>
                  handleChange("specialRequests", e.target.value)
                }
                placeholder="Any special requests, dietary requirements, or celebration arrangements..."
                rows={3}
                style={{ ...fieldStyle, resize: "vertical" }}
                data-ocid="booking.textarea"
              />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="btn-gold w-full py-4 flex items-center justify-center gap-2 text-sm"
              data-ocid="booking.submit_button"
            >
              {isPending && <Loader2 size={16} className="animate-spin" />}
              {isPending ? "Submitting..." : "Confirm Reservation"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
