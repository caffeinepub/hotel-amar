import { X } from "lucide-react";
import { useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const galleryImages = [
  {
    src: "/assets/generated/gallery-tajmahal.dim_800x600.jpg",
    alt: "Taj Mahal View",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    src: "/assets/generated/gallery-lobby.dim_800x600.jpg",
    alt: "Hotel Lobby",
    span: "",
  },
  {
    src: "/assets/generated/gallery-pool.dim_800x600.jpg",
    alt: "Swimming Pool",
    span: "",
  },
  {
    src: "/assets/generated/gallery-dining.dim_800x600.jpg",
    alt: "Fine Dining",
    span: "",
  },
  {
    src: "/assets/generated/room-deluxe.dim_800x600.jpg",
    alt: "Royal Deluxe Room",
    span: "",
  },
  {
    src: "/assets/generated/room-suite.dim_800x600.jpg",
    alt: "Premier Suite",
    span: "",
  },
  {
    src: "/assets/generated/room-heritage.dim_800x600.jpg",
    alt: "Heritage Suite",
    span: "",
  },
];

export default function GallerySection() {
  const { ref, isVisible } = useScrollAnimation();
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section
      id="gallery"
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
            ✦ Visual Journey ✦
          </p>
          <h2 className="section-heading mb-4">
            Capturing Agra&apos;s Essence
          </h2>
          <span className="gold-divider mb-0" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 auto-rows-[200px]">
          {galleryImages.map((img, idx) => (
            <button
              type="button"
              key={img.src}
              onClick={() => setLightbox(img.src)}
              className={`gallery-img-wrap relative overflow-hidden ${img.span} section-animate section-animate-delay-${Math.min(idx + 1, 4)} ${isVisible ? "visible" : ""}`}
              data-ocid={`gallery.item.${idx + 1}`}
              aria-label={`View ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 flex items-end p-3 opacity-0 hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(to top, oklch(0.08 0 0 / 70%) 0%, transparent 60%)",
                }}
              >
                <span
                  className="font-inter text-xs uppercase tracking-wider"
                  style={{ color: "oklch(0.90 0.01 80)" }}
                >
                  {img.alt}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "oklch(0.05 0 0 / 92%)" }}
          data-ocid="gallery.modal"
        >
          <button
            type="button"
            className="absolute top-4 right-4 p-2"
            onClick={() => setLightbox(null)}
            style={{ color: "oklch(0.90 0.01 80)" }}
            data-ocid="gallery.close_button"
          >
            <X size={28} />
          </button>
          <button
            type="button"
            className="absolute inset-0"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
            style={{ background: "transparent" }}
          />
          <img
            src={lightbox}
            alt="Gallery enlarged view"
            className="relative max-w-full max-h-[90vh] object-contain z-10"
          />
        </div>
      )}
    </section>
  );
}
