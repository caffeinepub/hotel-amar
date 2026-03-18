import { Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitContact } from "../hooks/useQueries";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation();
  const { mutate, isPending } = useSubmitContact();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    mutate(
      { ...form },
      {
        onSuccess: () => {
          toast.success("Message sent! We’ll get back to you within 24 hours.");
          setForm({ name: "", email: "", phone: "", message: "" });
        },
        onError: () => {
          toast.error(
            "Failed to send message. Please try calling us directly.",
          );
        },
      },
    );
  };

  const inputStyle = {
    background: "oklch(0.93 0.01 80)",
    border: "1px solid oklch(0.80 0.03 75)",
    padding: "0.75rem 1rem",
    fontFamily: "Inter, sans-serif",
    fontSize: "0.875rem",
    color: "oklch(0.15 0 0)",
    width: "100%",
    outline: "none",
  };

  return (
    <section
      id="contact"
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
            ✦ Get in Touch ✦
          </p>
          <h2 className="section-heading mb-4">Contact Us</h2>
          <span className="gold-divider mb-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className={`section-animate ${isVisible ? "visible" : ""}`}>
            <h3
              className="font-cinzel text-xl uppercase tracking-wide mb-8"
              style={{ color: "oklch(0.20 0 0)" }}
            >
              Get in Touch
            </h3>
            <div className="space-y-6">
              {[
                {
                  icon: MapPin,
                  title: "Address",
                  content:
                    "Fatehabad Road, Tourist Complex Area, Tajganj, Agra, Uttar Pradesh 282001, India",
                },
                { icon: Phone, title: "Phone", content: "+91 98370 36767" },
                {
                  icon: Mail,
                  title: "Email",
                  content: "reservations@hotelamar.com",
                },
                {
                  icon: Clock,
                  title: "Check-In / Check-Out",
                  content: "Check-in: 2:00 PM | Check-out: 11:00 AM",
                },
              ].map(({ icon: Icon, title, content }) => (
                <div key={title} className="flex gap-4">
                  <div
                    className="w-10 h-10 flex-shrink-0 flex items-center justify-center"
                    style={{
                      background: "oklch(0.70 0.10 75 / 15%)",
                      border: "1px solid oklch(0.70 0.10 75 / 35%)",
                    }}
                  >
                    <Icon size={16} style={{ color: "oklch(0.70 0.10 75)" }} />
                  </div>
                  <div>
                    <div
                      className="font-inter text-xs uppercase tracking-wider mb-1"
                      style={{ color: "oklch(0.55 0.02 65)" }}
                    >
                      {title}
                    </div>
                    <div
                      className="font-inter text-sm"
                      style={{ color: "oklch(0.25 0.01 65)" }}
                    >
                      {content}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className={`section-animate section-animate-delay-2 ${isVisible ? "visible" : ""}`}
            data-ocid="contact.modal"
          >
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="c-name"
                  className="block font-inter text-xs uppercase tracking-wider mb-2"
                  style={{ color: "oklch(0.45 0.02 65)" }}
                >
                  Full Name *
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Your name"
                  required
                  style={inputStyle}
                  data-ocid="contact.input"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="c-email"
                    className="block font-inter text-xs uppercase tracking-wider mb-2"
                    style={{ color: "oklch(0.45 0.02 65)" }}
                  >
                    Email *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="your@email.com"
                    required
                    style={inputStyle}
                    data-ocid="contact.input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-phone"
                    className="block font-inter text-xs uppercase tracking-wider mb-2"
                    style={{ color: "oklch(0.45 0.02 65)" }}
                  >
                    Phone
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    style={inputStyle}
                    data-ocid="contact.input"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="c-message"
                  className="block font-inter text-xs uppercase tracking-wider mb-2"
                  style={{ color: "oklch(0.45 0.02 65)" }}
                >
                  Message *
                </label>
                <textarea
                  id="c-message"
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="How can we assist you?"
                  required
                  rows={5}
                  style={{ ...inputStyle, resize: "vertical" }}
                  data-ocid="contact.textarea"
                />
              </div>
              <button
                type="submit"
                disabled={isPending}
                className="btn-gold w-full py-4 flex items-center justify-center gap-2"
                data-ocid="contact.submit_button"
              >
                {isPending && <Loader2 size={16} className="animate-spin" />}
                {isPending ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
